import {
  ArgumentNode,
  DirectiveDefinitionNode,
  DirectiveNode,
  Kind,
  ListValueNode,
  NameNode,
  ValueNode,
} from 'graphql';
import { Config } from './merge-typedefs.js';

function collectMultiInstanceDirectiveNames(
  directiveNodes: ReadonlyArray<DirectiveNode>,
): Set<string> {
  const seen = new Set<string>();
  const multi = new Set<string>();
  for (const directive of directiveNodes) {
    const name = directive.name.value;
    if (seen.has(name)) {
      multi.add(name);
    } else {
      seen.add(name);
    }
  }
  return multi;
}

function isRepeatableDirective(
  directive: DirectiveNode,
  directives?: Record<string, DirectiveDefinitionNode>,
  repeatableLinkImports?: Set<string>,
  inferredRepeatable?: Set<string>,
): boolean {
  const directiveDef = directives?.[directive.name.value];
  if (directiveDef) {
    return !!directiveDef.repeatable;
  }
  return !!(
    repeatableLinkImports?.has(directive.name.value) ||
    inferredRepeatable?.has(directive.name.value)
  );
}

function nameAlreadyExists(name: NameNode, namesArr: ReadonlyArray<NameNode>): boolean {
  return namesArr.some(({ value }) => value === name.value);
}

function mergeArguments(a1: readonly ArgumentNode[], a2: readonly ArgumentNode[]): ArgumentNode[] {
  const result: ArgumentNode[] = [];

  for (const argument of [...a2, ...a1]) {
    const existingIndex = result.findIndex(a => a.name.value === argument.name.value);

    if (existingIndex === -1) {
      result.push(argument);
    } else {
      const existingArg = result[existingIndex];

      if (existingArg.value.kind === 'ListValue') {
        const source = (existingArg.value as any).values;
        const target = (argument.value as ListValueNode).values;

        // merge values of two lists
        (existingArg.value as ListValueNode) = {
          ...existingArg.value,
          values: deduplicateLists(source, target, (targetVal, source) => {
            const value = (targetVal as any).value;
            return !value || !source.some((sourceVal: any) => sourceVal.value === value);
          }),
        };
      } else {
        (existingArg as any).value = argument.value;
      }
    }
  }

  return result;
}

// Keys are length-prefixed so that values of different kinds or boundaries never collide.
function encodeString(value: string): string {
  return value.length + ':' + value;
}

function joinUnordered(tag: string, keys: string[]): string {
  const length = keys.length;
  if (length > 1) {
    keys.sort();
  }
  return tag + length + ':' + keys.join('');
}

function getNamedValuesKey(
  tag: string,
  entries: ReadonlyArray<{ readonly name: NameNode; readonly value: ValueNode }>,
): string {
  const length = entries.length;
  if (length === 0) {
    return tag + '0:';
  }
  if (length === 1) {
    const entry = entries[0];
    return tag + '1:' + encodeString(entry.name.value) + getValueKey(entry.value);
  }
  const keys = new Array<string>(length);
  for (let i = 0; i < length; i++) {
    const entry = entries[i];
    keys[i] = encodeString(entry.name.value) + getValueKey(entry.value);
  }
  return joinUnordered(tag, keys);
}

function getValueKey(node: ValueNode): string {
  switch (node.kind) {
    case Kind.STRING:
      return 'S' + encodeString(node.value);
    case Kind.INT:
      return 'I' + encodeString(node.value);
    case Kind.FLOAT:
      return 'F' + encodeString(node.value);
    case Kind.ENUM:
      return 'E' + encodeString(node.value);
    case Kind.BOOLEAN:
      return node.value ? 'T' : 'B';
    case Kind.LIST: {
      const values = node.values;
      const length = values.length;
      if (length === 1) {
        return 'L1:' + getValueKey(values[0]);
      }
      const keys = new Array<string>(length);
      for (let i = 0; i < length; i++) {
        keys[i] = getValueKey(values[i]);
      }
      return joinUnordered('L', keys);
    }
    case Kind.OBJECT:
      return getNamedValuesKey('O', node.fields);
    case Kind.VARIABLE:
      return 'V';
    case Kind.NULL:
      return 'N';
    default: {
      const other = node as { kind: string; value: unknown };
      return 'X' + encodeString(other.kind) + encodeString(String(other.value));
    }
  }
}

const isLinkDirective = (directive: DirectiveNode): boolean => directive.name.value === 'link';
const getLinkDirectiveURL = (directive: DirectiveNode): string | undefined => {
  const stringValue = isLinkDirective(directive)
    ? directive.arguments?.find(arg => arg.name.value === 'url')?.value
    : undefined;
  return stringValue?.kind === 'StringValue' ? stringValue.value : undefined;
};

/**
 * Build a canonical key that identifies a directive by its name and arguments.
 */
const getDirectiveKey = (directive: DirectiveNode): string =>
  encodeString(directive.name.value) +
  (directive.arguments ? getNamedValuesKey('A', directive.arguments) : '');

// Small inputs are compared directly. Once these limits are exceeded, matching
// switches to canonical keys so that the cost stays bounded.
const MAX_DIRECT_DIRECTIVES = 8;
const MAX_DIRECT_ENTRIES = 8;
const DIRECT_BUDGET = 64;

type NamedValue = { readonly name: NameNode; readonly value: ValueNode };

// Remaining comparisons for the current direct match. Negative means the budget ran out.
let budget = 0;

function matchValues(a: ValueNode, b: ValueNode): boolean {
  if (--budget < 0 || a.kind !== b.kind) {
    return false;
  }
  switch (a.kind) {
    case Kind.LIST:
      return matchList(a.values, (b as typeof a).values);
    case Kind.OBJECT:
      return matchNamedValues(a.fields, (b as typeof a).fields);
    case Kind.VARIABLE:
    case Kind.NULL:
      return true;
    default:
      return a.value === (b as typeof a).value;
  }
}

function matchList(a: readonly ValueNode[], b: readonly ValueNode[]): boolean {
  const length = a.length;
  if (length !== b.length) {
    return false;
  }
  if (length > MAX_DIRECT_ENTRIES) {
    budget = -1;
    return false;
  }
  let used = 0;
  for (let i = 0; i < length; i++) {
    const item = a[i];
    if ((used & (1 << i)) === 0 && matchValues(item, b[i])) {
      used |= 1 << i;
      continue;
    }
    let j = 0;
    for (; j < length; j++) {
      if (budget < 0) {
        return false;
      }
      if (j !== i && (used & (1 << j)) === 0 && matchValues(item, b[j])) {
        used |= 1 << j;
        break;
      }
    }
    if (j === length) {
      return false;
    }
  }
  return true;
}

function matchNamedValue(a: NamedValue, b: NamedValue): boolean {
  return a.name.value === b.name.value && matchValues(a.value, b.value);
}

function matchNamedValues(a: readonly NamedValue[], b: readonly NamedValue[]): boolean {
  const length = a.length;
  if (length !== b.length) {
    return false;
  }
  if (length === 1) {
    return matchNamedValue(a[0], b[0]);
  }
  if (length > MAX_DIRECT_ENTRIES) {
    budget = -1;
    return false;
  }
  let used = 0;
  for (let i = 0; i < length; i++) {
    const item = a[i];
    if ((used & (1 << i)) === 0 && matchNamedValue(item, b[i])) {
      used |= 1 << i;
      continue;
    }
    let j = 0;
    for (; j < length; j++) {
      if (budget < 0) {
        return false;
      }
      if (j !== i && (used & (1 << j)) === 0 && matchNamedValue(item, b[j])) {
        used |= 1 << j;
        break;
      }
    }
    if (j === length) {
      return false;
    }
  }
  return true;
}

function matchDirectives(a: DirectiveNode, b: DirectiveNode): boolean {
  if (a.name.value !== b.name.value) {
    return false;
  }
  const argsA = a.arguments;
  const argsB = b.arguments;
  if (argsA === argsB) {
    return true;
  }
  return !!argsA && !!argsB && matchNamedValues(argsA, argsB);
}

export function mergeDirectives(
  d1: ReadonlyArray<DirectiveNode> = [],
  d2: ReadonlyArray<DirectiveNode> = [],
  config?: Config,
  directives?: Record<string, DirectiveDefinitionNode>,
): DirectiveNode[] {
  const reverseOrder: boolean | undefined = config && config.reverseDirectives;
  const asNext = reverseOrder ? d1 : d2;
  const asFirst = reverseOrder ? d2 : d1;
  // When a type already has multiple applications of the same directive name and the
  // other merge input has none (typical when extending a type), treat that name as
  // repeatable if no directive definition is available — otherwise those applications
  // are collapsed while re-merging the type's own directives (#6505).
  // Only infer when the other side has zero applications so legitimate merges of the
  // same directive from two documents (e.g. @link import lists) still combine.
  const d1Names = new Set(d1.map(directive => directive.name.value));
  const d2Names = new Set(d2.map(directive => directive.name.value));
  const inferredRepeatable = new Set<string>();
  for (const name of collectMultiInstanceDirectiveNames(d1)) {
    if (!d2Names.has(name)) {
      inferredRepeatable.add(name);
    }
  }
  for (const name of collectMultiInstanceDirectiveNames(d2)) {
    if (!d1Names.has(name)) {
      inferredRepeatable.add(name);
    }
  }
  const result: DirectiveNode[] = [];
  let firstRepeatable: DirectiveNode | undefined;
  let directRepeatable: DirectiveNode[] | undefined;
  let seenRepeatable: Set<string> | undefined;
  for (const directive of [...asNext, ...asFirst]) {
    if (
      isRepeatableDirective(
        directive,
        directives,
        config?.repeatableLinkImports,
        inferredRepeatable,
      )
    ) {
      // Skip repeated, identical directives that come before this instance.
      if (!firstRepeatable) {
        firstRepeatable = directive;
        result.push(directive);
        continue;
      }
      if (!seenRepeatable) {
        budget = DIRECT_BUDGET;
        let duplicate = false;
        if (!directRepeatable) {
          duplicate = matchDirectives(directive, firstRepeatable);
        } else if (directRepeatable.length < MAX_DIRECT_DIRECTIVES) {
          for (let i = 0; i < directRepeatable.length; i++) {
            if (matchDirectives(directive, directRepeatable[i])) {
              duplicate = true;
              break;
            }
            if (budget < 0) {
              break;
            }
          }
        } else {
          budget = -1;
        }
        if (budget >= 0) {
          if (!duplicate) {
            directRepeatable ??= [firstRepeatable];
            directRepeatable.push(directive);
            result.push(directive);
          }
          continue;
        }
        seenRepeatable = new Set<string>();
        if (directRepeatable) {
          for (const previous of directRepeatable) {
            seenRepeatable.add(getDirectiveKey(previous));
          }
        } else {
          seenRepeatable.add(getDirectiveKey(firstRepeatable));
        }
      }
      const key = getDirectiveKey(directive);
      if (!seenRepeatable.has(key)) {
        seenRepeatable.add(key);
        result.push(directive);
      }
    } else {
      const firstAt = result.findIndex(d => d.name.value === directive.name.value);
      if (firstAt === -1) {
        // if did not find a directive with this name on the result set already
        result.push(directive);
      } else {
        if (isLinkDirective(directive) && isLinkDirective(result[firstAt])) {
          const url1 = getLinkDirectiveURL(directive);
          const url2 = getLinkDirectiveURL(result[firstAt]);
          // if both are link directives but with different urls, do not merge them
          if (url1 && url2 && url1 !== url2) {
            result.push(directive);
            continue;
          }
        }
        // if not repeatable and found directive with the same name already in the result set,
        // then merge the arguments of the existing directive and the new directive
        const mergedArguments = mergeArguments(
          directive.arguments ?? [],
          result[firstAt].arguments ?? [],
        );
        result[firstAt] = {
          ...result[firstAt],
          arguments: mergedArguments.length === 0 ? undefined : mergedArguments,
        };
      }
    }
  }

  return result;
}

export function mergeDirective(
  node: DirectiveDefinitionNode,
  existingNode?: DirectiveDefinitionNode,
): DirectiveDefinitionNode {
  if (existingNode) {
    return {
      ...node,
      arguments: deduplicateLists(
        existingNode.arguments || [],
        node.arguments || [],
        (arg, existingArgs) =>
          !nameAlreadyExists(
            arg.name,
            existingArgs.map(a => a.name),
          ),
      ),
      locations: [
        ...existingNode.locations,
        ...node.locations.filter(name => !nameAlreadyExists(name, existingNode.locations)),
      ],
    };
  }

  return node;
}

function deduplicateLists<T>(
  source: readonly T[],
  target: readonly T[],
  filterFn: (val: T, source: readonly T[]) => boolean,
): T[] {
  return source.concat(target.filter(val => filterFn(val, source)));
}
