import path from 'path';
import { parse, print } from 'graphql';
import { removeEmptyNodes } from '@graphql-tools/optimize';
import { uniqueCode } from '@graphql-tools/webpack-loader-runtime';
import { testIf } from '../../testing/utils';
import loader from '../src/index.js';

function useLoader(source: string, options: any, loaderThis: Record<string, unknown> = {}): string {
  const code = loader.call({ cacheable() {}, query: options, ...loaderThis } as any, source);
  if (typeof code !== 'string') {
    throw new Error('webpack-loader must return source synchronously in this test');
  }
  return code;
}

function evaluateLoader(
  source: string,
  options: any = {},
  requireImpl: (id: string) => unknown = () => {
    throw new Error('unexpected require');
  },
) {
  const code = useLoader(source, options);
  const module = { exports: {} as any };
  // eslint-disable-next-line no-new-func
  new Function('module', 'exports', 'require', code)(module, module.exports, requireImpl);
  return module.exports;
}

test('noEmptyNodes strips empty arrays from operations and fragments', () => {
  const docStr = /* GraphQL */ `
    query Foo {
      foo {
        bar
      }
    }
    fragment BarFields on Bar {
      id
    }
  `;
  const parsed = parse(docStr, { noLocation: true });
  const optimized = removeEmptyNodes(parsed);

  expect(useLoader(docStr, {})).toContain(`var doc = ${JSON.stringify(parsed)};`);
  expect(useLoader(docStr, { noEmptyNodes: true })).toContain(
    `var doc = ${JSON.stringify(optimized)};`,
  );

  const optimizedJson = JSON.stringify(optimized);
  expect(optimizedJson).not.toContain('"arguments":[]');
  expect(optimizedJson).not.toContain('"directives":[]');
  expect(optimizedJson).not.toContain('"variableDefinitions":[]');

  const exported = evaluateLoader(docStr, { noEmptyNodes: true });
  expect(print(exported)).toBe(print(parsed));
});

test('noEmptyNodes still strips empty arrays from SDL', () => {
  const docStr = /* GraphQL */ `
    type Foo {
      bar: String
    }
  `;
  const optimized = removeEmptyNodes(parse(docStr, { noLocation: true }));
  expect(useLoader(docStr, { noEmptyNodes: true })).toContain(
    `var doc = ${JSON.stringify(optimized)};`,
  );
  expect(JSON.stringify(optimized)).not.toContain('"arguments":[]');
  expect(JSON.stringify(optimized)).not.toContain('"directives":[]');
});

test('noDescription stays SDL-only when noEmptyNodes is set', () => {
  const sdl = /* GraphQL */ `
    """
    A type
    """
    type Foo {
      bar: String
    }
  `;
  const sdlCode = useLoader(sdl, { noDescription: true, noEmptyNodes: true });
  expect(sdlCode).not.toContain('"description"');

  const operation = /* GraphQL */ `
    """
    An operation
    """
    query Foo {
      foo
    }
  `;
  const operationDoc = removeEmptyNodes(parse(operation, { noLocation: true }));
  const operationCode = useLoader(operation, { noDescription: true, noEmptyNodes: true });
  expect(operationCode).toContain(`var doc = ${JSON.stringify(operationDoc)};`);
});

testIf(!globalThis.Bun)('basic query', () => {
  const docStr = /* GraphQL */ `
    query Foo {
      foo
    }
  `;
  const doc = useLoader(docStr, {});

  const docLine = `var doc = ${JSON.stringify(parse(docStr, { noLocation: true }))};`;

  expect(doc).toContain(docLine);
  expect(doc).toContain('module.exports = $gqlExports');
  expect(doc).toContain(uniqueCode);
  expect(doc).toContain('$gqlEachNamedDefinition');
  expect(doc).toContain('Object.defineProperty($gqlExports, opName');

  const exported = evaluateLoader(docStr);
  expect(print(exported)).toBe(print(parse(docStr)));
  expect(print(exported.Foo)).toBe(print(parse(docStr)));
});

testIf(!globalThis.Bun)('namedExports defaults to true for a single named query', () => {
  const docStr = 'query Viewer { viewer { id } }';
  const doc = useLoader(docStr, { importHelpers: true });

  expect(doc).toContain('$gqlOneQuery');
  expect(doc).toContain('module.exports = $gqlExports');
  expect(doc).not.toContain('module.exports = doc');

  const exported = evaluateLoader(docStr, { importHelpers: true }, () => ({
    useUnique: () => (defs: unknown) => defs,
  }));
  expect(print(exported)).toBe(print(parse(docStr, { noLocation: true })));
  expect(print(exported.Viewer)).toBe(print(parse(docStr, { noLocation: true })));
});

testIf(!globalThis.Bun)('namedExports false emits only the default document (#8755)', () => {
  const docStr = 'query Viewer { viewer { id } }';
  const doc = useLoader(docStr, {
    namedExports: false,
    importHelpers: true,
  });

  expect(doc).toContain('module.exports = doc');
  expect(doc).not.toContain('$gqlOneQuery');
  expect(doc).not.toContain('$gqlCollectFragmentReferences');
  expect(doc).not.toContain('$gqlEachNamedDefinition');
  expect(doc).not.toContain('export { $gql_exp_');

  const exported = evaluateLoader(docStr, { namedExports: false, importHelpers: true }, () => ({
    useUnique: () => (defs: unknown) => defs,
  }));
  expect(print(exported)).toBe(print(parse(docStr, { noLocation: true })));
  expect(exported.Viewer).toBeUndefined();
});

test('namedExports false with esModule skips named export helpers (#8755)', () => {
  const docStr = 'query Viewer { viewer { id } }';
  const doc = useLoader(docStr, {
    namedExports: false,
    esModule: true,
    importHelpers: true,
  });

  expect(doc).toContain('export default doc');
  expect(doc).not.toContain('$gqlOneQuery');
  expect(doc).not.toContain('export { $gql_exp_');
});

testIf(!globalThis.Bun)('CommonJS keeps __proto__ as an own named export', () => {
  const docStr = /* GraphQL */ `
    query __proto__ {
      foo
    }
  `;
  const exported = evaluateLoader(docStr);

  expect(Object.hasOwn(exported, '__proto__')).toBe(true);
  expect(Object.getPrototypeOf(exported)).toBe(Object.prototype);
  expect(print(Object.getOwnPropertyDescriptor(exported, '__proto__')?.value)).toBe(
    print(parse(docStr)),
  );
});

test('basic query with esModules on', () => {
  const docStr = /* GraphQL */ `
    query Foo {
      foo
    }
  `;
  const doc = useLoader(docStr, {
    esModule: true,
  });

  const docLine = `var doc = ${JSON.stringify(parse(docStr, { noLocation: true }))};`;
  const exportLine = `export default doc`;

  expect(doc).toContain(docLine);
  expect(doc).toContain(exportLine);
  expect(doc).toContain(uniqueCode);
  expect(doc).toContain('export { $gql_exp_0 as Foo }');
});

test('esModule #import uses the default export of the required document (#7935)', () => {
  const docStr = `#import "./frag.graphql"\nquery Foo {\n  foo\n}`;
  const doc = useLoader(docStr, {
    esModule: true,
  });

  expect(doc).toContain('require("./frag.graphql").default');
  expect(doc).toContain('export default doc');
});

test('replaceKinds enabled', () => {
  const docStr = /* GraphQL */ `
    query Foo {
      foo
    }
  `;
  const doc = useLoader(docStr, {
    replaceKinds: true,
  });

  expect(doc).toMatch(`var Kind = require('graphql/language/kinds');`);
  expect(doc).toMatch(`"kind": Kind.DOCUMENT`);
  expect(doc).not.toMatch(`"kind": "`);
});

test('multiple named operations export each operation by name', () => {
  const docStr = /* GraphQL */ `
    mutation deleteMenuMutation {
      deleteMenu
    }
    mutation upsertMenuMutation {
      upsertMenu
    }
  `;

  expect(() => useLoader(docStr, {})).not.toThrow();

  const exported = evaluateLoader(docStr);
  expect(print(exported)).toBe(print(parse(docStr)));
  expect(print(exported.deleteMenuMutation)).toBe(
    print(
      parse(/* GraphQL */ `
        mutation deleteMenuMutation {
          deleteMenu
        }
      `),
    ),
  );
  expect(print(exported.upsertMenuMutation)).toBe(
    print(
      parse(/* GraphQL */ `
        mutation upsertMenuMutation {
          upsertMenu
        }
      `),
    ),
  );
});

test('named operation export includes only the fragments that operation uses', () => {
  const docStr = /* GraphQL */ `
    mutation deleteMenuMutation {
      deleteMenu {
        ...MenuFields
      }
    }
    mutation upsertMenuMutation {
      upsertMenu {
        id
      }
    }
    fragment MenuFields on Menu {
      id
      name
    }
  `;

  const exported = evaluateLoader(docStr);
  expect(print(exported.deleteMenuMutation)).toBe(
    print(
      parse(/* GraphQL */ `
        mutation deleteMenuMutation {
          deleteMenu {
            ...MenuFields
          }
        }
        fragment MenuFields on Menu {
          id
          name
        }
      `),
    ),
  );
  expect(print(exported.upsertMenuMutation)).toBe(
    print(
      parse(/* GraphQL */ `
        mutation upsertMenuMutation {
          upsertMenu {
            id
          }
        }
      `),
    ),
  );
  expect(print(exported.MenuFields)).toBe(
    print(
      parse(/* GraphQL */ `
        fragment MenuFields on Menu {
          id
          name
        }
      `),
    ),
  );
});

test('imported fragments are available to named operation exports', () => {
  const docStr = `#import "./menuFields.graphql"
mutation deleteMenuMutation {
  deleteMenu {
    ...MenuFields
  }
}
mutation upsertMenuMutation {
  upsertMenu {
    id
  }
}`;
  const fragmentDoc = parse(
    /* GraphQL */ `
      fragment MenuFields on Menu {
        id
        name
      }
    `,
    { noLocation: true },
  );

  const exported = evaluateLoader(docStr, {}, (id: string) => {
    expect(id).toBe('./menuFields.graphql');
    return fragmentDoc;
  });

  expect(print(exported.deleteMenuMutation)).toBe(
    print(
      parse(/* GraphQL */ `
        mutation deleteMenuMutation {
          deleteMenu {
            ...MenuFields
          }
        }
        fragment MenuFields on Menu {
          id
          name
        }
      `),
    ),
  );
  expect(print(exported.upsertMenuMutation)).toBe(
    print(
      parse(/* GraphQL */ `
        mutation upsertMenuMutation {
          upsertMenu {
            id
          }
        }
      `),
    ),
  );
  expect(print(exported.MenuFields)).toBe(
    print(
      parse(/* GraphQL */ `
        fragment MenuFields on Menu {
          id
          name
        }
      `),
    ),
  );
});

test('CommonJS exports a fragment that exists only via #import', () => {
  const docStr = `#import "./menuFields.graphql"
{
  foo {
    ...MenuFields
  }
}`;
  const fragmentDoc = parse(
    /* GraphQL */ `
      fragment MenuFields on Menu {
        id
        name
      }
    `,
    { noLocation: true },
  );

  const exported = evaluateLoader(docStr, {}, (id: string) => {
    expect(id).toBe('./menuFields.graphql');
    return fragmentDoc;
  });

  expect(print(exported.MenuFields)).toBe(
    print(
      parse(/* GraphQL */ `
        fragment MenuFields on Menu {
          id
          name
        }
      `),
    ),
  );
});

function useLoaderAsync(
  source: string,
  options: any,
  loaderThis: Record<string, unknown> = {},
): Promise<string> {
  return new Promise((resolve, reject) => {
    let settled = false;
    const finish = (err: Error | null | undefined, code?: string) => {
      if (settled) {
        return;
      }
      settled = true;
      if (err) {
        reject(err);
        return;
      }
      resolve(code as string);
    };

    const result = loader.call(
      {
        cacheable() {},
        query: options,
        async() {
          return finish;
        },
        ...loaderThis,
      } as any,
      source,
    );

    if (typeof result === 'string') {
      finish(null, result);
    } else if (result && typeof (result as Promise<string>).then === 'function') {
      (result as Promise<string>).then(code => finish(null, code), finish);
    }
  });
}

test('esModule exports fragments introduced by #import', () => {
  const fragmentSource = /* GraphQL */ `
    fragment MenuFields on Menu {
      id
      name
    }
  `;
  const docStr = `#import "./menuFields.graphql"
query Foo {
  foo {
    ...MenuFields
  }
}`;
  const doc = useLoader(
    docStr,
    {
      esModule: true,
    },
    {
      context: '/graphql',
      addDependency() {},
      fs: {
        readFileSync(filePath: string) {
          expect(filePath).toBe(path.resolve('/graphql', './menuFields.graphql'));
          return fragmentSource;
        },
      },
    },
  );

  expect(doc).toContain('export { $gql_exp_0 as Foo }');
  expect(doc).toContain('export { $gql_exp_1 as MenuFields }');
});

test('esModule #import uses webpack resolve relative to the importing file', async () => {
  const extraSource = /* GraphQL */ `
    fragment ExtraFields on Menu {
      extra
    }
  `;
  const fragmentSource = `#import "./extra.graphql"
fragment MenuFields on Menu {
  id
  ...ExtraFields
}`;
  const docStr = `#import "@menu/fields.graphql"
query Foo {
  foo {
    ...MenuFields
  }
}`;
  const files: Record<string, string> = {
    '/src/fragments/fields.graphql': fragmentSource,
    '/src/fragments/extra.graphql': extraSource,
  };
  const resolveCalls: Array<[string, string]> = [];

  const doc = await useLoaderAsync(
    docStr,
    {
      esModule: true,
    },
    {
      context: '/src/queries',
      resourcePath: '/src/queries/foo.graphql',
      addDependency() {},
      resolve(
        contextDir: string,
        request: string,
        callback: (err: Error | null, result?: string) => void,
      ) {
        resolveCalls.push([contextDir, request]);
        if (request === '@menu/fields.graphql') {
          callback(null, '/src/fragments/fields.graphql');
          return;
        }
        if (request === './extra.graphql' && contextDir === '/src/fragments') {
          callback(null, '/src/fragments/extra.graphql');
          return;
        }
        callback(new Error(`unexpected resolve ${contextDir} ${request}`));
      },
      fs: {
        readFileSync(filePath: string) {
          const contents = files[filePath];
          if (contents == null) {
            throw new Error(`missing ${filePath}`);
          }
          return contents;
        },
      },
    },
  );

  expect(resolveCalls).toEqual([
    ['/src/queries', '@menu/fields.graphql'],
    ['/src/fragments', './extra.graphql'],
  ]);
  expect(doc).toContain('export { $gql_exp_0 as Foo }');
  expect(doc).toContain('export { $gql_exp_1 as MenuFields }');
  expect(doc).toContain('export { $gql_exp_2 as ExtraFields }');
});

test('single unnamed operation still default-exports the document', () => {
  const docStr = /* GraphQL */ `
    {
      foo
    }
  `;
  const exported = evaluateLoader(docStr);
  expect(print(exported)).toBe(print(parse(docStr)));
  expect(exported.foo).toBeUndefined();
});

test('multiple unnamed operations throw', () => {
  const docStr = /* GraphQL */ `
    mutation {
      deleteMenu
    }
    mutation {
      upsertMenu
    }
  `;

  expect(() => useLoader(docStr, {})).toThrow(
    'GraphQL operation names are required when a file contains multiple operations',
  );
});

test('esModule emits a named export for each operation', () => {
  const docStr = /* GraphQL */ `
    mutation deleteMenuMutation {
      deleteMenu
    }
    mutation upsertMenuMutation {
      upsertMenu
    }
  `;
  const doc = useLoader(docStr, {
    esModule: true,
  });

  expect(doc).toContain('export default doc');
  expect(doc).toContain('$gqlOneQuery(doc, "deleteMenuMutation")');
  expect(doc).toContain('export { $gql_exp_0 as deleteMenuMutation }');
  expect(doc).toContain('$gqlOneQuery(doc, "upsertMenuMutation")');
  expect(doc).toContain('export { $gql_exp_1 as upsertMenuMutation }');
});

test('variable type names are not treated as fragment spreads', () => {
  const docStr = /* GraphQL */ `
    mutation upsertMenuMutation($input: MenuFields) {
      upsertMenu(input: $input)
    }
    mutation deleteMenuMutation {
      deleteMenu {
        ...MenuFields
      }
    }
    fragment MenuFields on Menu {
      id
    }
  `;

  const exported = evaluateLoader(docStr);
  expect(print(exported.upsertMenuMutation)).toBe(
    print(
      parse(/* GraphQL */ `
        mutation upsertMenuMutation($input: MenuFields) {
          upsertMenu(input: $input)
        }
      `),
    ),
  );
  expect(print(exported.deleteMenuMutation)).toBe(
    print(
      parse(/* GraphQL */ `
        mutation deleteMenuMutation {
          deleteMenu {
            ...MenuFields
          }
        }
        fragment MenuFields on Menu {
          id
        }
      `),
    ),
  );
});

test('operation and fragment with the same name cannot be exported', () => {
  const docStr = /* GraphQL */ `
    query Shared {
      node {
        ...Shared
      }
    }
    fragment Shared on Node {
      id
    }
  `;

  expect(() => useLoader(docStr, {})).toThrow(
    'GraphQL operation and fragment both named "Shared" cannot be exported from the same file',
  );
});

test('esModule exports JavaScript keyword operation names as aliases', () => {
  const docStr = /* GraphQL */ `
    mutation delete {
      deleteMenu
    }
  `;
  const doc = useLoader(docStr, {
    esModule: true,
  });

  expect(doc).toContain('$gqlOneQuery(doc, "delete")');
  expect(doc).toContain('export { $gql_exp_0 as delete }');
});

test('CommonJS rejects operation names that would replace the document', () => {
  const docStr = /* GraphQL */ `
    query definitions {
      foo
    }
  `;

  expect(() => useLoader(docStr, {})).toThrow(
    'Cannot export GraphQL operation or fragment named "definitions" because it would replace the default document',
  );
});

test('operation named oneQuery still exports without replacing the helper', () => {
  const docStr = /* GraphQL */ `
    query oneQuery {
      foo
    }
    query other {
      bar
    }
  `;

  const exported = evaluateLoader(docStr);
  expect(print(exported.oneQuery)).toBe(
    print(
      parse(/* GraphQL */ `
        query oneQuery {
          foo
        }
      `),
    ),
  );
  expect(print(exported.other)).toBe(
    print(
      parse(/* GraphQL */ `
        query other {
          bar
        }
      `),
    ),
  );
});
