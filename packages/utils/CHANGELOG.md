# @graphql-tools/utils

## 13.2.5

### Patch Changes

- [#8792](https://github.com/ardatan/graphql-tools/pull/8792) [`e48e4ba`](https://github.com/ardatan/graphql-tools/commit/e48e4baa77a7a02a954a46c5e3b3fb201a055534) Thanks [@IgorReszczynski](https://github.com/IgorReszczynski)! - Make `mergeDeep`, and with it `mergeResolvers`, fast when many sources define the same nested object

## 13.2.4

### Patch Changes

- [#8668](https://github.com/ardatan/graphql-tools/pull/8668) [`6fe72ed`](https://github.com/ardatan/graphql-tools/commit/6fe72ed5bdfa751304ecaa7684ef400c78c15043) Thanks [@abu-tahir-0](https://github.com/abu-tahir-0)! - Fix `mergeDeep` misclassifying mixed sources after arrays with different lengths

## 13.2.3

### Patch Changes

- [#8673](https://github.com/ardatan/graphql-tools/pull/8673) [`9a3f94f`](https://github.com/ardatan/graphql-tools/commit/9a3f94fa82c3a4cfddc4f7506bd5af6e3249670e) Thanks [@dependabot](https://github.com/apps/dependabot)! - dependencies updates:
    - Updated dependency [`@whatwg-node/promise-helpers@^2.0.2` ↗︎](https://www.npmjs.com/package/@whatwg-node/promise-helpers/v/2.0.2) (from `^2.0.1`, in `dependencies`)

## 13.2.2

### Patch Changes

- [#8641](https://github.com/ardatan/graphql-tools/pull/8641) [`77d599f`](https://github.com/ardatan/graphql-tools/commit/77d599f3f9aea7de2f52eb574c6267d405dcfc24) Thanks [@m-sanders](https://github.com/m-sanders)! - Print argument and input field defaults configured with the deprecated `defaultValue` on graphql 17.
  
  graphql 17 leaves `default` undefined for those, so `printSchemaWithDirectives` dropped the default.

## 13.2.1

### Patch Changes

- [#8626](https://github.com/ardatan/graphql-tools/pull/8626) [`cc144f6`](https://github.com/ardatan/graphql-tools/commit/cc144f65952233e0e1a5fc8fba56fb79d585bc1d) Thanks [@dependabot](https://github.com/apps/dependabot)! - dependencies updates:
    - Updated dependency [`@whatwg-node/promise-helpers@^2.0.1` ↗︎](https://www.npmjs.com/package/@whatwg-node/promise-helpers/v/2.0.1) (from `^2.0.0`, in `dependencies`)

- [#8628](https://github.com/ardatan/graphql-tools/pull/8628) [`03f8963`](https://github.com/ardatan/graphql-tools/commit/03f8963fe2e0db3c75c679c8cf75686577fce05e) Thanks [@ardatan](https://github.com/ardatan)! - Cache `collectFields` / `collectSubfields` across executions when the document has no variable-conditional `@skip`, `@include`, or `@defer`, so `variableValues` are omitted from the cache key for those documents.

## 13.2.0

### Minor Changes

- [#8606](https://github.com/ardatan/graphql-tools/pull/8606) [`6da2904`](https://github.com/ardatan/graphql-tools/commit/6da2904047c9f50309f3c76ce1f5a93f7c846fd3) Thanks [@ardatan](https://github.com/ardatan)! - `loadDocuments` / `loadTypedefs` now accept `errorHandling` so a single invalid file does not have to hide the rest of the load.
  
  A glob that mixes a valid operation with broken SDL used to throw the first `Syntax Error` and drop every other file:
  
  ```graphql
  # valid.query.graphql
  query ValidQuery {
    a
  }
  ```
  
  ```graphql
  # broken-a.query.graphql
  query {
    a
  ```
  
  ```ts
  await loadDocuments('**/*.query.graphql', {
    loaders: [new GraphQLFileLoader()],
  });
  // throws Syntax Error
  ```
  
  `errorHandling` chooses what happens next. The default is unchanged (`throw` the first error).
  
  `aggregate` waits until every source is attempted, then throws `AggregateError` with each parse/load failure:
  
  ```ts
  await loadDocuments('**/*.query.graphql', {
    loaders: [new GraphQLFileLoader()],
    errorHandling: 'aggregate',
  });
  ```
  
  `return` does not throw. Failed sources stay in the result as `{ location, error }` without a `document`, next to the sources that parsed:
  
  ```ts
  const sources = await loadDocuments('**/*.query.graphql', {
    loaders: [new GraphQLFileLoader(), new CodeFileLoader()],
    errorHandling: 'return',
  });
  
  sources[0].document; // ValidQuery
  sources[1].document; // undefined
  sources[1].error; // GraphQLError: Syntax Error
  ```
  
  `Source` now has an optional `error` field. `@graphql-tools/graphql-file-loader` and `@graphql-tools/code-file-loader` honor the same option. `CodeFileLoader`'s existing `noSilentErrors` default is unchanged unless `errorHandling` is set.
  
  Custom loader failures and incomplete inline documents (`query Foo {`) follow the same option. `errorHandling: 'throw'` raises the first failure, not `AggregateError`.

### Patch Changes

- [#8588](https://github.com/ardatan/graphql-tools/pull/8588) [`7770067`](https://github.com/ardatan/graphql-tools/commit/7770067cde22f437bf5d4f30f8cf88060a45efda) Thanks [@ardatan](https://github.com/ardatan)! - `rewireTypes` (used by `mapSchema` and `addTypes`) now recreates only the types that actually reference a replaced type.
  
  `mapSchema` already changes just the mapped types. `rewireTypes` then walked every type and built a new `GraphQLObjectType` / enum / scalar so field pointers stayed consistent. That is correct, and it is overkill when a pipeline maps one type on a large schema: unrelated types, unused enums, and unused scalars were cloned on every pass.
  
  The crawl now finds types whose field, argument, interface, or union members point at a different object than the type map (including wrapper types created during mapping), then rebuilds only that set. Specified directives stay as-is. Types that do not reach a replacement keep the same JavaScript object.
  
  `createStub` returns the graphql-js specified scalars for `String` / `ID` / `Int` / `Float` / `Boolean` instead of building an object or input with that name. Stitch `typeFromAST` uses `createStub` for every field type.
  
  ```ts
  const schema = buildSchema(/* GraphQL */ `
    scalar Unused
    enum Color { RED }
    type Query { foo: Foo }
    type Foo { id: ID }
  `)
  
  const mapped = mapSchema(schema, {
    [MapperKind.OBJECT_TYPE]: type =>
      type.name === 'Foo'
        ? new GraphQLObjectType({ ...type.toConfig(), description: 'mapped' })
        : undefined,
  })
  
  mapped.getType('Unused') === schema.getType('Unused')
  mapped.getType('Color') === schema.getType('Color')
  ```

- [#8608](https://github.com/ardatan/graphql-tools/pull/8608) [`f956bfe`](https://github.com/ardatan/graphql-tools/commit/f956bfee7871fe0ae10b95cb5ca4132739dc08de) Thanks [@ardatan](https://github.com/ardatan)! - `transformInputValue` now keeps falsy list items when GraphQL coerces a singleton into a list.
  
  A `[String]` / `[Int]` / `[Boolean]` field can receive `""`, `0`, or `false` instead of a one-element array. The previous `asArray` helper treated those as empty and produced `[]`, so rename and other input transforms dropped a valid value. `null` is still returned as-is. A real list is still walked item by item.

## 13.1.3

### Patch Changes

- [#8575](https://github.com/ardatan/graphql-tools/pull/8575) [`7fbc6e7`](https://github.com/ardatan/graphql-tools/commit/7fbc6e7fc4640985e97be21d17c1f6e025e7021f) Thanks [@ardatan](https://github.com/ardatan)! - `mapSchema` now remaps directive argument defaults the same way it already remaps field argument defaults.
  
  Use case: `UserRole` is remapped to internal ids, and `@auth` defaults to `USER`.
  
  ```ts
  const schema = mapSchema(originalSchema, {
    [MapperKind.ENUM_VALUE]: (valueConfig, typeName, _schema, externalValue) => {
      if (typeName === 'UserRole' && externalValue === 'USER') {
        return { ...valueConfig, value: '3user' };
      }
      return valueConfig;
    },
  });
  
  // directive @auth(role: UserRole = USER)
  schema.getDirective('auth').args.find(arg => arg.name === 'role').defaultValue;
  // before: "USER"
  // after:  "3user"
  ```
  
  `mapSchema` serializes the stored default with the source type before parsing with the remapped type, so an internal value that matches another enum name (`USER` -> `"ADMIN"`) stays `"ADMIN"` instead of being parsed as that name.
  
  `forEachDefaultValue` walks directive arguments too, so `makeExecutableSchema` enum resolvers get the same result.

- [#8574](https://github.com/ardatan/graphql-tools/pull/8574) [`5ceed9d`](https://github.com/ardatan/graphql-tools/commit/5ceed9d16fc776fb5a8ec7b5cf2d585f3a0b082e) Thanks [@ardatan](https://github.com/ardatan)! - Published `Executor` types include `/// <reference lib="esnext.disposable" preserve="true" />` so consumers do not need `skipLibCheck` or a full `esnext` lib just to import this package.
  
  Use case: an app with `"lib": ["es2022"]` or `["es2024"]` and `skipLibCheck: false` that imports `@graphql-tools/utils`:
  
  ```ts
  import type { Executor } from '@graphql-tools/utils';
  
  export const executor: Executor = async request => {
    // ...
  };
  ```
  
  `Executor` can return a `Disposable` / `AsyncIterable` result. Those names live in TypeScript's `esnext.disposable` lib, which is not part of `es2022`/`es2024`. Without the preserved reference, `tsc` reports `Cannot find name 'Disposable'`. With it, the published `.d.ts` pulls in that lib for the consumer automatically.

## 13.1.2

### Patch Changes

- [#8558](https://github.com/ardatan/graphql-tools/pull/8558) [`501109b`](https://github.com/ardatan/graphql-tools/commit/501109b28b5b679a2f3d28a50cdaecc41624bee7) Thanks [@ardatan](https://github.com/ardatan)! - `printSchemaWithDirectives` no longer turns unquoted directive argument literals into strings.
  
  In GraphQL SDL, an unquoted identifier in value position is an `EnumValue` AST node. A quoted value is a `StringValue`. Those are different kinds even when the argument type is a custom scalar rather than an `enum` type. `parseLiteral` on that scalar receives the original kind, so a custom scalar can treat `argument_value` and `"argument_value"` as different inputs.
  
  The printer was reconstructing directive arguments from JS values. `valueFromASTUntyped` maps both kinds to the same string, and `astFromValue` then emits a `StringValue`. The printed SDL became `@directive(arg: "argument_value")` even though the schema AST still had `@directive(arg: argument_value)`.
  
  That is a round-trip / fidelity bug: loaders, schema diffs, snapshots, and subgraph publishes see different SDL, and a scalar that distinguishes the two kinds changes meaning. Default scalars coerce both to the same JS string, so many runtime paths do not notice.
  
  When the original AST is still the source of truth, `printSchemaWithDirectives` now keeps those directive argument nodes, including nested list and input-object values. If directive values are supplied only through extensions (code-first), JS strings are still printed as strings because the original kind is not available.
  
  Fixes [#8557](https://github.com/ardatan/graphql-tools/issues/8557)

## 13.1.1

### Patch Changes

- [#8552](https://github.com/ardatan/graphql-tools/pull/8552) [`f87bdf4`](https://github.com/ardatan/graphql-tools/commit/f87bdf4545ad2ce7e59f5e18a852069c804e18b6) Thanks [@ardatan](https://github.com/ardatan)! - `INCREMENTAL_DELIVERY_SPECS` is the shared HTTP contract for `incrementalSpec`. Each row maps an Accept / Content-Type parameter (`deferSpec=20220824`, `incrementalSpec=v0.2`, ...) to the executor payload id (`'v0.1'` | `'v0.2'`).
  
  GraphQL Yoga, Hive Gateway, HTTP executors, and other servers should look up this table instead of hardcoding spec strings. When a later incremental spec ships, the work stays in graphql-tools: add a row here and an executor publisher. Consumers bump `@graphql-tools/utils` / `@graphql-tools/executor`. Accept negotiation, Content-Type echo, and 406 for unknown spec params keep working without a Yoga / Gateway / executor-http patch for the new identifier.
  
  Unknown values for a registered parameter name stay unsupported (HTTP 406). Helpers: `lookupIncrementalDeliverySpec`, `getMultipartContentType`, `getDefaultIncrementalDeliverySpec`, `getIncrementalSpecParameterNames`.

## 13.1.0

### Minor Changes

- [#8550](https://github.com/ardatan/graphql-tools/pull/8550) [`4db5750`](https://github.com/ardatan/graphql-tools/commit/4db575007172f9295e82c6d233ebd9c5dae9d6b4) Thanks [@ardatan](https://github.com/ardatan)! - `@graphql-tools/executor` can publish both incremental delivery payload formats from one execution kernel. Pass `incrementalSpec: 'v0.1' | 'v0.2'` on `execute` / `subscribe` / `normalizedExecutor` (also on `ExecutionRequest` for `executorFromSchema`). `'v0.1'` remains the default and keeps the existing `path` / `label` patches used with `multipart/mixed;deferSpec=20220824`. `'v0.2'` emits Apollo incremental v0.2 payloads (`pending` with `id` and `path`, `incremental` with `id` and optional `subPath`, `completed`) used with `multipart/mixed;incrementalSpec=v0.2`.
  
  Field execution, `@defer` / `@stream` scheduling, and `AbortSignal` cancellation are shared. Spec-specific JSON is built by a publisher: v0.1 still yields `{ incremental, hasNext }`; v0.2 assigns ids when a pending group is first announced, groups streamed items under one pending path, and reports completion separately. Nested `@defer` patches are collected as children of the parent patch so v0.2 can announce the inner fragment only after the parent is pending, without making the nested fragment wait on the parent's promise (v0.1 sibling completion is unchanged aside from incremental array order).
  
  Publisher state (`Map` / `Set` of ids) is allocated only for `'v0.2'`. `StreamGroup` is created only for v0.2 and only when items are actually streamed. v0.2 stream completion uses an open-count on the group instead of scanning `subsequentPayloads`.
  
  `mergeIncrementalResult` still merges v0.1 `path` / `items` patches. For v0.2 it records `pending` ids on the execution result, writes deferred `data` at `pending.path + subPath`, appends streamed `items` onto the list at `pending.path`, and folds `completed.errors` into `errors`. `visitResult` flattens nested deferred patches so result visiting still sees fields that live under a child `@defer`.

## 13.0.2

### Patch Changes

- [#8546](https://github.com/ardatan/graphql-tools/pull/8546) [`34b740b`](https://github.com/ardatan/graphql-tools/commit/34b740ba11ef58458fd077b12953d9de81221b11) Thanks [@ardatan](https://github.com/ardatan)! - Add `asGetArgumentValuesVariables` and `coerceGetVariableValuesResult` helpers for GraphQL 16/17 `VariableValues` compatibility when calling `getArgumentValues` / normalizing `getVariableValues` results for helpers like `shouldIncludeNode`.

## 13.0.1

### Patch Changes

- [#8540](https://github.com/ardatan/graphql-tools/pull/8540) [`15efe55`](https://github.com/ardatan/graphql-tools/commit/15efe550f6b8d5c2073dc4ef812031397ddf3506) Thanks [@ardatan](https://github.com/ardatan)! - Align `memoize4` third-level cache initialization with the `let` + reassignment pattern used by `memoize3` / `memoize5`.
  
  Previously a nested `const cache4` inside `if (!cache4)` shadowed the outer binding. Runtime behavior was already safe (that branch stores the map and returns), but the declaration was easy to misread and fragile if the early return were removed. The helper now assigns to the outer `let cache4` instead, with regression tests for the third-level cache path.

## 13.0.0

### Major Changes

- [#8515](https://github.com/ardatan/graphql-tools/pull/8515) [`1d70c62`](https://github.com/ardatan/graphql-tools/commit/1d70c6262952b14d774b3871eee91c450baf89a8) Thanks [@ardatan](https://github.com/ardatan)! - Drop GraphQL v14/v15 support and require Node.js >= 22.18.
  
  - `graphql` peer range is now `^16.0.0 || ^17.0.0`.
  - `engines.node` is now `>=22.18.0` (Node `fs.glob` + Babel 8).
  - Dev tooling and `@graphql-tools/graphql-tag-pluck` move to Babel 8 (`@babel/core` / parser / traverse / types).
  - The standalone `cross-inspect` package is discontinued. Use `inspect` from `@graphql-tools/utils` instead (Node `util.inspect` via `process.getBuiltinModule`, with a small `JSON.stringify` / `String` fallback).
  
  ### Removed `@graphql-tools/utils` exports
  
  | Removed | Use instead |
  | --- | --- |
  | `getArgumentValues` | `import { getArgumentValues } from 'graphql'` |
  | `coerceInputs` / `graphqlJSCompat` | graphql@16+ APIs (`getArgumentValues`, etc.) |
  | `createDeferred` / `createDeferredPromise` | `const { promise, resolve, reject } = Promise.withResolvers()` |
  | `createGraphQLError` | `new GraphQLError(message, options)` from `graphql` |
  | `mapMaybePromise` | `handleMaybePromise` from `@whatwg-node/promise-helpers` |
  | `isPromise` / `fakePromise` / `mapAsyncIterator` / `MaybePromise` | `@whatwg-node/promise-helpers` |
  | `registerAbortSignalListener` / `getAbortPromise` | `AbortSignal` APIs (`throwIfAborted`, `addEventListener('abort', …, { once: true })`, `AbortSignal.any`, …) |
  | `withCancel` / `getAsyncIterableWithCancel` / `getAsyncIteratorWithCancel` | Handle cancellation on the async iterator’s `return()` (or your transport abort path) |
  | `debugTimerStart` / `debugTimerEnd` | Your own timing / `console.time` if needed |
  | `PromiseWithResolvers` (type) | Built-in `PromiseWithResolvers<T>` / return type of `Promise.withResolvers()` |
  
  `inspect` and the WeakMap `memoize1`…`memoize2of5` helpers remain on `@graphql-tools/utils` (inspect is no longer re-exported from `cross-inspect`).
  
  ### File matching (`globby` → `fs.glob`)
  
  Loaders and `@graphql-tools/load-files` now use Node’s `fs.glob` through:
  
  ```ts
  import { matchFiles, matchFilesSync } from '@graphql-tools/load-files';
  ```
  
  Directory symlinks are followed for recursive (`**`) patterns:
  
  - On Node.js ≥26.1 (and ≥24.16 where backported), `fs.glob` `followSymlinks` is used.
  - On older engines, symlink directories are discovered only under each pattern’s literal prefix (not the whole `cwd`) and patterns are re-rooted.
  - Non-recursive / literal patterns skip the symlink walk entirely.
  
  `@graphql-tools/executor` hot-path caches (`collectSubfields`, argument coercion, `@stream` detection) use `memoize2` / `memoize3` from utils. `collectSubFields` in utils stays unmemoized so the executor can own a single memoize3 layer.
  
  ### Errors and other cleanup
  
  - Prefer `new GraphQLError(message, options)` from `graphql`. Experimental schema `coordinate` support remains on `locatedError` / `relocatedError` / `getSchemaCoordinate`.
  - Removed GraphQL versions older than 16 compatibility branches (error construction, validation rule name suffixes, `URL.canParse` fallback).
  - Promise helpers should be imported from `@whatwg-node/promise-helpers` (`handleMaybePromise`, `isPromise`, `fakePromise`, `mapAsyncIterator`, `MaybePromise`) rather than re-exported from utils.

### Patch Changes

- [#8515](https://github.com/ardatan/graphql-tools/pull/8515) [`1d70c62`](https://github.com/ardatan/graphql-tools/commit/1d70c6262952b14d774b3871eee91c450baf89a8) Thanks [@ardatan](https://github.com/ardatan)! - dependencies updates:
    - Updated dependency [`@graphql-typed-document-node/core@^3.2.0` ↗︎](https://www.npmjs.com/package/@graphql-typed-document-node/core/v/3.2.0) (from `^3.1.1`, in `dependencies`)
    - Removed dependency [`cross-inspect@1.0.1` ↗︎](https://www.npmjs.com/package/cross-inspect/v/1.0.1) (from `dependencies`)
    - Updated dependency [`graphql@^16.0.0 || ^17.0.0` ↗︎](https://www.npmjs.com/package/graphql/v/16.0.0) (from `^14.0.0 || ^15.0.0 || ^16.0.0 || ^17.0.0`, in `peerDependencies`)

## 12.1.0

### Minor Changes

- [#8445](https://github.com/ardatan/graphql-tools/pull/8445) [`82457d1`](https://github.com/ardatan/graphql-tools/commit/82457d1f5ba4b4fa7ec475e9cc3713a0b2b139e8) Thanks [@ardatan](https://github.com/ardatan)! - **Fix:** Preserve symbol-keyed GraphQL extensions when building, merging, or extracting schemas.
  
  GraphQL.js v17 allows `string | symbol` keys on schema/type/field `extensions` (via `toObjMapWithSymbols`). `@graphql-tools` was dropping those symbol keys in two places:
  
  1. `mergeDeep` only walked enumerable **string** keys (`for...in`), so symbol extensions were lost when applying `schemaExtensions`.
  2. `extractExtensionsFromSchema` did not copy **non-enumerable** own symbol keys (enumerable symbols already survive object rest/spread; the explicit loop covers the non-enumerable case).
  
  ### Example (bug)
  
  ```ts
  import { makeExecutableSchema } from '@graphql-tools/schema'
  
  const META = Symbol('META')
  
  const schema = makeExecutableSchema({
    typeDefs: /* GraphQL */ `
      type Query {
        hello: String
      }
    `,
    schemaExtensions: {
      schemaExtensions: {
        [META]: { source: 'app' },
        tagged: true,
      },
      types: {},
    },
  })
  
  // Before: only string keys survived
  // schema.extensions === { tagged: true }
  
  // After: symbol keys are preserved
  // schema.extensions[META] === { source: 'app' }
  // schema.extensions.tagged === true
  ```
  
  Schema extension merge/extract and resolver merging always enable `{ enumerable: true, nonEnumerable: true }` so symbol keys survive in tools' own merge/extract paths on every supported GraphQL.js major. (GraphQL.js itself may still drop symbol keys from field configs below v17 when rebuilding types.)
  
  ### `mergeDeep` API
  
  `mergeDeep` now accepts an **options object**. The old positional boolean arguments still work but are **deprecated**.
  
  ```ts
  import { mergeDeep } from '@graphql-tools/utils'
  
  // Deprecated (still supported)
  mergeDeep([a, b], false, true, false, true)
  //                ^proto ^arrays ^len  ^non-enumerable symbols only
  
  // Preferred
  mergeDeep([a, b], {
    respectPrototype: false,
    respectArrays: true,
    respectArrayLength: false,
    respectSymbols: {
      enumerable: true, // merge `obj[sym] = value` keys
      nonEnumerable: true, // copy defineProperty(..., { enumerable: false }) symbols
    },
  })
  ```
  
  `respectSymbols` defaults to `{ enumerable: false, nonEnumerable: false }` (symbols dropped), matching the historical default. The legacy 5th positional flag still maps to `{ nonEnumerable: true }` only.
  
  Resolver map types (`IResolvers` / field resolver `extensions` and type `__extensions`) now use `ExtensionsObject` (`Record<string | symbol, any>`), so symbol-keyed resolver extensions type-check under GraphQL.js v17+.

### Patch Changes

- [#8513](https://github.com/ardatan/graphql-tools/pull/8513) [`98673c3`](https://github.com/ardatan/graphql-tools/commit/98673c3531ce0a1b5f5f89e99b3554da5581418d) Thanks [@ardatan](https://github.com/ardatan)! - fix(utils): coerce GraphQL 17 argument defaults in getArgumentValues via local input coercion (defaults, missing variables, nested sources)

- [#8493](https://github.com/ardatan/graphql-tools/pull/8493) [`a75d725`](https://github.com/ardatan/graphql-tools/commit/a75d72530f07f6162b45a5627964188cac4cea8b) Thanks [@cpruijsen](https://github.com/cpruijsen)! - Keep argument types of defined directives when pruning so that unused directives such as `@key(fields: _FieldSet!)` retain their full definitions instead of losing the argument together with its type.

## 12.0.4

### Patch Changes

- [#8499](https://github.com/ardatan/graphql-tools/pull/8499) [`fd95dc9`](https://github.com/ardatan/graphql-tools/commit/fd95dc9c2211ab91d142d58044a80b5f40835b70) Thanks [@ardatan](https://github.com/ardatan)! - Skip empty and whitespace-only `description` values in `getDescriptionNode` / `printSchemaWithDirectives`, so loaders that set `description: ""` no longer emit `""""""` in printed SDL.

## 12.0.3

### Patch Changes

- [#8482](https://github.com/ardatan/graphql-tools/pull/8482) [`19f5b33`](https://github.com/ardatan/graphql-tools/commit/19f5b3373fd7ace0688d19950fc529ce8347952a) Thanks [@ardatan](https://github.com/ardatan)! - Compare incremental path keys to `__proto__` at the property access in `setObjectKeyPath`, in addition to the existing `isSafeObjectKey` check.

## 12.0.2

### Patch Changes

- [#8456](https://github.com/ardatan/graphql-tools/pull/8456) [`b1fbba2`](https://github.com/ardatan/graphql-tools/commit/b1fbba2c52ce6b6d6f0aa92b927654d3eeaa0a8d) Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
    - Updated dependency [`@whatwg-node/promise-helpers@^2.0.0` ↗︎](https://www.npmjs.com/package/@whatwg-node/promise-helpers/v/2.0.0) (from `^1.0.0`, in `dependencies`)

- [#8467](https://github.com/ardatan/graphql-tools/pull/8467) [`20d36a5`](https://github.com/ardatan/graphql-tools/commit/20d36a5c6eb8fd5524420988e01a48618c450d70) Thanks [@ardatan](https://github.com/ardatan)! - Fix prototype pollution in `mergeIncrementalResult`
  
  Path segments are now rejected unless they are primitive strings or numbers, and keys named `__proto__`, `constructor` or `prototype` are still blocked. Previously a non-primitive segment such as `["__proto__"]` bypassed the string equality guard and was coerced into a write on `Object.prototype`.
  
  Also exports shared `isSafeObjectKey` / `isDangerousObjectKey` helpers used by this path walker and other package call sites. `@graphql-tools/merge` and `@graphql-tools/mock` are patched so they ship with the new imports; `updateInternalDependencies` raises their utils floor when `12.0.2` is versioned.

## 12.0.1

### Patch Changes

- [#8368](https://github.com/ardatan/graphql-tools/pull/8368) [`60db079`](https://github.com/ardatan/graphql-tools/commit/60db079ef847a3a6cfad6053fee2c8f4021b43aa) Thanks [@ardatan](https://github.com/ardatan)! - Omit mutation/subscription from `printSchemaWithDirectives` when those root types are no longer present on the schema (e.g. after `pruneSchema`).

- [#8366](https://github.com/ardatan/graphql-tools/pull/8366) [`57e316d`](https://github.com/ardatan/graphql-tools/commit/57e316d1ee21668761d6b8ad7692e494db8ffab4) Thanks [@ardatan](https://github.com/ardatan)! - Allow `%` in paths checked by `isValidPath` (e.g. directories from URL-encoded repo names).

- [#8370](https://github.com/ardatan/graphql-tools/pull/8370) [`1c1c5a0`](https://github.com/ardatan/graphql-tools/commit/1c1c5a02931d3e444401beef6d6765054d29369d) Thanks [@ardatan](https://github.com/ardatan)! - Clean up `observableToAsyncIterable` queues and unsubscribe when the observable completes, so iterators do not retain references after `done`. Fixes leak detection flakes related to [#8057](https://github.com/ardatan/graphql-tools/issues/8057).

- [#8370](https://github.com/ardatan/graphql-tools/pull/8370) [`1c1c5a0`](https://github.com/ardatan/graphql-tools/commit/1c1c5a02931d3e444401beef6d6765054d29369d) Thanks [@ardatan](https://github.com/ardatan)! - Prefer runtime `description` values over stale `astNode` descriptions in `printSchemaWithDirectives` / `getDescriptionNode`. Fixes [#5508](https://github.com/ardatan/graphql-tools/issues/5508).

- [#8423](https://github.com/ardatan/graphql-tools/pull/8423) [`0b9529f`](https://github.com/ardatan/graphql-tools/commit/0b9529f1988fd36186a7c106a6efe0356f1b7f2e) Thanks [@enisdenjo](https://github.com/enisdenjo)! - Fix prototype pollution in `mergeDeep`
  
  Source keys named `__proto__`, `constructor` or `prototype` are now skipped at every recursion level, and the check for an existing key uses `hasOwnProperty` instead of `in`, so inherited properties are never used as merge targets.
  
  Previously, merging untrusted data such as `JSON.parse('{"constructor":{"__proto__":{"call":"x"}}}')` could reach and overwrite properties on `Object.prototype` or `Function.prototype`.

## 12.0.0

### Major Changes

- [#8346](https://github.com/ardatan/graphql-tools/pull/8346)
  [`2273c21`](https://github.com/ardatan/graphql-tools/commit/2273c21960fa12b59f7793c01ee024b1cef002e6)
  Thanks [@ardatan](https://github.com/ardatan)! - This release adds GraphQL v17 support and aligns
  the existing executor implementation with the latest GraphQL v17 API changes. The following
  changes are included:

  - `getAsyncHelpers` is now available on `GraphQLResolveInfo`. Its `track` method is used whenever
    `waitUntil` is available, as in Yoga's
    [Explicit Resource Management](https://the-guild.dev/graphql/yoga-server/docs/features/explicit-resource-management)
  - `getAbortSignal` is now available on `GraphQLResolveInfo`, matching behavior that was already
    available in this executor implementation, as in Yoga's
    [Execution Cancellation](https://the-guild.dev/graphql/yoga-server/docs/features/execution-cancellation)
  - `GraphQLResolveInfo` automatically aligns `variableValues` according to the GraphQL version for
    better compatibility. In GraphQL v17 and above, `variableValues` follows the wrapped shape
    (`{ coerced, sources }`) expected by GraphQL APIs. In GraphQL v16 and below, `variableValues`
    remains a flat map as in previous versions.
  - If your custom scalar resolvers define `__serialize` and `__parseValue`, they are automatically
    mapped to `coerceOutputValue` and `coerceInputValue` in GraphQL v17.
  - **BREAKING**: `@graphql-tools/executor`'s `getVariableValues` now returns `{ variableValues }`
    on success, where `variableValues` is a `VariableValues` object (`{ coerced, sources }`). On
    failure, it returns `{ errors }`.
  - **BREAKING**: `collectFields`, `shouldIncludeNode`, `getDeferValues`, and `collectSubFields` now
    need a `VariableValues` object instead of `Record<string, any>` for the `variableValues`
    argument.
  - `visitResult` now internally normalizes `ExecutionRequest.variables` into a
    `VariableValues`-compatible shape (`{ coerced, sources }`) before traversing selections.

## 11.2.2

### Patch Changes

- [#8302](https://github.com/ardatan/graphql-tools/pull/8302)
  [`e90719b`](https://github.com/ardatan/graphql-tools/commit/e90719baf08bf1aa7b372759dd197ac27e71dc64)
  Thanks [@pbomb](https://github.com/pbomb)! - fix mergeDeep to treat explicit undefined property
  values as overrides rather than skipping them, distinct from an absent property

## 11.2.1

### Patch Changes

- [#8204](https://github.com/ardatan/graphql-tools/pull/8204)
  [`615c1a2`](https://github.com/ardatan/graphql-tools/commit/615c1a27f2a379eac74127815effc8e062bdc47c)
  Thanks [@pbomb](https://github.com/pbomb)! - fix mergeDeep to treat null property values as
  explicit overrides rather than skipping them

## 11.2.0

### Minor Changes

- [#8226](https://github.com/ardatan/graphql-tools/pull/8226)
  [`2609c94`](https://github.com/ardatan/graphql-tools/commit/2609c94954bff598f0d38aac629a2ec955adbc44)
  Thanks [@eddeee888](https://github.com/eddeee888)! - getDocumentNodeFromSchema: Add arg
  defaultValue support for graphql@17

## 11.1.1

### Patch Changes

- [#8256](https://github.com/ardatan/graphql-tools/pull/8256)
  [`981d461`](https://github.com/ardatan/graphql-tools/commit/981d4618e16c2697a19c96b55d5f84186079f63d)
  Thanks [@twavv](https://github.com/twavv)! - Fix `mergeDeep` returning `undefined` instead of `{}`
  when merging two or more empty objects.

  Previously the output accumulator was only initialized inside the per-key loop, so merging sources
  with no own keys (e.g. `mergeDeep([{}, {}])`) left it `undefined`. This silently dropped
  empty-object values during nested merges (`{ data: {} }` became `{ data: undefined }`), which
  could surface as "Cannot return null for non-nullable field" errors when stitching schemas. The
  accumulator is now initialized as soon as an object source is encountered.

## 11.1.0

### Minor Changes

- [#8144](https://github.com/ardatan/graphql-tools/pull/8144)
  [`a4b7dce`](https://github.com/ardatan/graphql-tools/commit/a4b7dceaeec9561bf77b8a0804774b604b97b060)
  Thanks [@enisdenjo](https://github.com/enisdenjo)! - Deep merge and preserve non-enumerable
  symbols

## 11.0.1

### Patch Changes

- [`ae36a0e`](https://github.com/ardatan/graphql-tools/commit/ae36a0ebc2464665d5be13d167485bf173d96313)
  Thanks [@mattkrick](https://github.com/mattkrick)! - Handle enum values correctly if they are
  arguments of directives defined in the extensions

## 11.0.0

### Major Changes

- [#7685](https://github.com/ardatan/graphql-tools/pull/7685)
  [`6f3776c`](https://github.com/ardatan/graphql-tools/commit/6f3776c06e80aa6b793be9742e9b2453f8746276)
  Thanks [@ardatan](https://github.com/ardatan)! - Support "federation/subgraph style" schemas in
  `astFromSchema` and `printSchemaWithDirectives`

  If a `GraphQLSchema` doesn't have any defined operation types, we should print the schema
  definition as an extension rather than omitting it entirely. They are not a valid schema on their
  own, but they are valid subgraph schemas in a federation setup, and it is possible to build such
  schemas with `assumeValid` options.

  ```ts
  // A schema without defined root types
  buildSchema(
    /* GraphQL */ `
      extend schema @link(url: "https://specs.apollo.dev/federation/v2.0", import: ["@key"])

      type User @key(fields: "id") {
        id: ID!
        username: String
      }
    `,
    { assumeValid: true, assumeValidSDL: true }
  )
  ```

  **POTENTIAL BREAKING CHANGE**: This can be a breaking change because now the schema above will be
  printed as the input, previously `extend schema` was converted to `schema {}`.

## 10.11.0

### Minor Changes

- [#7588](https://github.com/ardatan/graphql-tools/pull/7588)
  [`2118a80`](https://github.com/ardatan/graphql-tools/commit/2118a80e2658076745ef314fc10e2030d7148394)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - Add optional schema coordinate in error
  extensions. This extension allows to precisely identify the source of the error by automated tools
  like tracing or monitoring.

  This new feature is opt-in, you have to enable it using `schemaCoordinateInErrors` executor
  option.

  **Caution:** This feature, when enabled, will expose information about your schema. If you need to
  keep your schema private and secret, you should strip this attribute at serialization time before
  sending errors to the client.

  ```ts
  import { parse } from 'graphql'
  import { normalizedExecutor } from '@graphql-tools/executor'
  import { getSchemaCoordinate } from '@graphql-tools/utils'
  import schema from './schema'

  const result = await normalizedExecutor({
    schema,
    document: parse(`...`),
    schemaCoordinateInErrors: true // enable adding schema coordinate to graphql errors
  })

  if (result.errors) {
    for (const error of result.errors) {
      console.log('Error in resolver ', error.coordinate, ':', error.message)
      // or with `getSchemaCoordinate` util, to workaround types if needed
      console.log('Error in resolver', getSchemaCoordinate(error), ':', error.message)
    }
  }
  ```

## 10.10.3

### Patch Changes

- [#7683](https://github.com/ardatan/graphql-tools/pull/7683)
  [`2fe123a`](https://github.com/ardatan/graphql-tools/commit/2fe123aedaa9f996cd30bbffa43dcba864c13bc9)
  Thanks [@ardatan](https://github.com/ardatan)! - Revert
  https://github.com/ardatan/graphql-tools/pull/7683 which can cause unexpected breaking changes so
  as before the schema extension node will always be converted to a schema definition node

## 10.10.2

### Patch Changes

- [#7679](https://github.com/ardatan/graphql-tools/pull/7679)
  [`dddc5f6`](https://github.com/ardatan/graphql-tools/commit/dddc5f6cc5fa3208dc14a850e25a183b797a5f71)
  Thanks [@ardatan](https://github.com/ardatan)! - Support "federation/subgraph style" schemas in
  `astFromSchema` and `printSchemaWithDirectives`

  If a `GraphQLSchema` doesn't have any defined operation types, we should print the schema
  definition as an extension rather than omitting it entirely. They are not a valid schema on their
  own, but they are valid subgraph schemas in a federation setup, and it is possible to build such
  schemas with `assumeValid` options.

  ```ts
  // A schema without defined root types
  buildSchema(
    /* GraphQL */ `
      extend schema @link(url: "https://specs.apollo.dev/federation/v2.0", import: ["@key"])

      type User @key(fields: "id") {
        id: ID!
        username: String
      }
    `,
    { assumeValid: true, assumeValidSDL: true }
  )
  ```

## 10.10.1

### Patch Changes

- [`fbb58b5`](https://github.com/ardatan/graphql-tools/commit/fbb58b51c4993ba9680ce6c2ef7203ab3a142713)
  Thanks [@ardatan](https://github.com/ardatan)! - Remove \`dset\` dependency

## 10.10.0

### Minor Changes

- [#5269](https://github.com/ardatan/graphql-tools/pull/5269)
  [`fded91e`](https://github.com/ardatan/graphql-tools/commit/fded91e34c19cabdcca1bc49146fda1b8fd5661c)
  Thanks [@uroslates](https://github.com/uroslates)! - Add default values to the arguments

  When the schema is like following;

  ```graphql
  type Query {
      getAllPages(currentPage: Int = 0, pageSize: Int = 10, pageType: getAllPages_pageType = ContentPage, sort: String = "asc"): PagesList
  }

  enum getAllPages_pageType {
      ContentPage
      CategoryPage
      CatalogPage
  }

  type PagesList {
      ...
  }
  ```

  The generated operation will be like following;

  ```graphql
  query getAllPages_query($currentPage: Int = 0, $pageSize: Int = 10, $pageType: getAllPages_pageType = ContentPage, $sort: String = "asc") {
      getAllPages(currentPage: $currentPage, pageSize: $pageSize, pageType: $pageType, sort: $sort) {
          ...
      }
  }
  ```

### Patch Changes

- [#7012](https://github.com/ardatan/graphql-tools/pull/7012)
  [`fd105f4`](https://github.com/ardatan/graphql-tools/commit/fd105f4e3a81a32050b5a104d1040ffbb86c6ff5)
  Thanks [@ardatan](https://github.com/ardatan)! - Fix the bug in `mergeDeep`;

  The following inputs and outputs are corrected;
  - `mergeDeep([{a:2}, undefined])` - Any nullish values should be ignored so it should return
    `{a:2}`
  - `mergeDeep([])` - no sources should return `undefined`
  - `mergeDeep([undefined])` - no sources should return `undefined`

- [#5294](https://github.com/ardatan/graphql-tools/pull/5294)
  [`3b99a9b`](https://github.com/ardatan/graphql-tools/commit/3b99a9b6c6f190b2108dc6571bb64a7c3319edd6)
  Thanks [@n1ru4l](https://github.com/n1ru4l)! - Do not map builtin scalars

## 10.9.1

### Patch Changes

- [`32d0457`](https://github.com/ardatan/graphql-tools/commit/32d0457f3fae53b408bd8de459bf4541fcc14a23)
  Thanks [@ardatan](https://github.com/ardatan)! - Fix oneOf handling

## 10.9.0

### Minor Changes

- [#7281](https://github.com/ardatan/graphql-tools/pull/7281)
  [`53db005`](https://github.com/ardatan/graphql-tools/commit/53db00540c2549748afdeeb65bb45a6c45ce57d3)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - Add optional `subgraphName` preoperty
  to the `ExecutionRequest` interface for usage in Gateways like Hive Gateway.

### Patch Changes

- [#7282](https://github.com/ardatan/graphql-tools/pull/7282)
  [`22af985`](https://github.com/ardatan/graphql-tools/commit/22af98581e983079ec7e53677b905d3d03117524)
  Thanks [@renovate](https://github.com/apps/renovate)! - Support `@oneOf` directive

## 10.8.6

### Patch Changes

- [`d123e26`](https://github.com/ardatan/graphql-tools/commit/d123e26b30b4febbbe1780bd32773b60e614dbf0)
  Thanks [@ardatan](https://github.com/ardatan)! - Fix incomplete string escaping/encoding

## 10.8.5

### Patch Changes

- [#6977](https://github.com/ardatan/graphql-tools/pull/6977)
  [`90a717e`](https://github.com/ardatan/graphql-tools/commit/90a717e35a7e4e51da4fe747cb73544f24698fb7)
  Thanks [@ardatan](https://github.com/ardatan)! - In executor, do not use leaking
  `registerAbortSignalListener`, and handle listeners inside the execution context

- [#7025](https://github.com/ardatan/graphql-tools/pull/7025)
  [`26518de`](https://github.com/ardatan/graphql-tools/commit/26518debfcb668e8feb5fb146271a13da92b778a)
  Thanks [@ardatan](https://github.com/ardatan)! - Better handling for field name handling in
  `buildOperationForField`

## 10.8.4

### Patch Changes

- [`155944b`](https://github.com/ardatan/graphql-tools/commit/155944b11e7ff1d8816ba3e9a4e4aa035c81f645)
  Thanks [@ardatan](https://github.com/ardatan)! - Fix breaking change by adding
  `PromiseWithResolvers` back

## 10.8.3

### Patch Changes

- [#6971](https://github.com/ardatan/graphql-tools/pull/6971)
  [`4a2eb14`](https://github.com/ardatan/graphql-tools/commit/4a2eb14d0e3394d3dfbb3d83856500c5fb548285)
  Thanks [@ardatan](https://github.com/ardatan)! - dependencies updates:
  - Added dependency
    [`@whatwg-node/promise-helpers@^1.0.0` ↗︎](https://www.npmjs.com/package/@whatwg-node/promise-helpers/v/1.0.0)
    (to `dependencies`)

## 10.8.2

### Patch Changes

- [`3547bba`](https://github.com/ardatan/graphql-tools/commit/3547bbadd3ad4fa01a950fd685345f7c9c934e2f)
  Thanks [@ardatan](https://github.com/ardatan)! - Relax `extensions` type

## 10.8.1

### Patch Changes

- [`651a5dc`](https://github.com/ardatan/graphql-tools/commit/651a5dccb466b04f7fd16561cd264acd306e0711)
  Thanks [@ardatan](https://github.com/ardatan)! - Fix the regression on var counting

## 10.8.0

### Minor Changes

- [#6921](https://github.com/ardatan/graphql-tools/pull/6921)
  [`357b2ee`](https://github.com/ardatan/graphql-tools/commit/357b2ee6eef5e1f3b2b067728e9b167b1c2f82e5)
  Thanks [@renovate](https://github.com/apps/renovate)! - New `isUrl` helper, and it uses
  `URL.canParse` if available

### Patch Changes

- [`0a3e193`](https://github.com/ardatan/graphql-tools/commit/0a3e193e1ed70bd744375bfb4a10e515ecf59019)
  Thanks [@ardatan](https://github.com/ardatan)! - Do not add `_v` prefix if there is only one
  argument/variable

## 10.7.2

### Patch Changes

- [#6822](https://github.com/ardatan/graphql-tools/pull/6822)
  [`53bb601`](https://github.com/ardatan/graphql-tools/commit/53bb60104782738f51a2c2de42d6da7aba191537)
  Thanks [@enisdenjo](https://github.com/enisdenjo)! - dependencies updates:
  - Updated dependency [`dset@^3.1.4` ↗︎](https://www.npmjs.com/package/dset/v/3.1.4) (from `^3.1.2`,
    in `dependencies`)

- [#6822](https://github.com/ardatan/graphql-tools/pull/6822)
  [`53bb601`](https://github.com/ardatan/graphql-tools/commit/53bb60104782738f51a2c2de42d6da7aba191537)
  Thanks [@enisdenjo](https://github.com/enisdenjo)! - Bump dset dependency handling the
  CVE-2024-21529

  https://security.snyk.io/vuln/SNYK-JS-DSET-7116691

## 10.7.1

### Patch Changes

- [#6809](https://github.com/ardatan/graphql-tools/pull/6809)
  [`4912f19`](https://github.com/ardatan/graphql-tools/commit/4912f19b290a06c603b00e268d49abebddc3fd6d)
  Thanks [@AaronMoat](https://github.com/AaronMoat)! - Remove use of `VoidFunction` type, which
  requires DOM types

## 10.7.0

### Minor Changes

- [#6789](https://github.com/ardatan/graphql-tools/pull/6789)
  [`2c70d27`](https://github.com/ardatan/graphql-tools/commit/2c70d276c510be18f7ce9e966c4653ff3c9b2641)
  Thanks [@n1ru4l](https://github.com/n1ru4l)! - - New helper function `getAbortPromise` to get a
  promise rejected when `AbortSignal` is aborted
  - New helper function `registerAbortSignalListener` to register a listener to abort a promise when
    `AbortSignal` is aborted

  Instead of using `.addEventListener('abort', () => {/* ... */})`, we register a single listener to
  avoid warnings on Node.js like
  `MaxListenersExceededWarning: Possible EventEmitter memory leak detected. 11 abort listeners added. Use emitter.setMaxListeners() to increase limit`.

## 10.6.4

### Patch Changes

- [#6769](https://github.com/ardatan/graphql-tools/pull/6769)
  [`6a8123b`](https://github.com/ardatan/graphql-tools/commit/6a8123be34d3270e4e6a628c7b4ef35fa66f52a1)
  Thanks [@ardatan](https://github.com/ardatan)! - Improvements for `fakePromise` so it can be used
  without params to create a `void` Promise

## 10.6.3

### Patch Changes

- [`020b9e4`](https://github.com/ardatan/graphql-tools/commit/020b9e47b51f9847bf915de5faefe09dc04d9612)
  Thanks [@ardatan](https://github.com/ardatan)! - \`AbortSignal\` in \`GraphQLResolveInfo\`, and
  \`AbortSignal\` in \`ExecutionRequest\`

## 10.6.2

### Patch Changes

- [#6737](https://github.com/ardatan/graphql-tools/pull/6737)
  [`1b24656`](https://github.com/ardatan/graphql-tools/commit/1b24656d3d13274820e52bede56991b0c54e8060)
  Thanks [@ardatan](https://github.com/ardatan)! - Handle array of primitives correctly

  The bug was following;

  ```ts
  mergeDeep([{ options: ['$a', '$b'] }, { options: ['$c'] }, { options: ['$d', '$e'] }])

  // results in { options: [{}, {}] }
  ```

## 10.6.1

### Patch Changes

- [`1e02935`](https://github.com/ardatan/graphql-tools/commit/1e0293562961fb12b267235e5aa6d0e83d0e7d0f)
  Thanks [@ardatan](https://github.com/ardatan)! - Handle parse errors correctly when loader gets a
  string directly

## 10.6.0

### Minor Changes

- [`414e404`](https://github.com/ardatan/graphql-tools/commit/414e404a06478ea8ddd1065bd765de14af0f6c43)
  Thanks [@ardatan](https://github.com/ardatan)! - new `fakePromise`, `mapMaybePromise` and
  `fakeRejectPromise` helper functions

## 10.5.6

### Patch Changes

- [#6677](https://github.com/ardatan/graphql-tools/pull/6677)
  [`dc5043b`](https://github.com/ardatan/graphql-tools/commit/dc5043bb7c9afaca907c242eb6bf65e8019d79c4)
  Thanks [@enisdenjo](https://github.com/enisdenjo)! - `onError` and `onEnd` callbacks from
  `mapAsyncIterator` are invoked only once regardless of how many times `throw`/`return` was called
  on the iterator

## 10.5.5

### Patch Changes

- [#6524](https://github.com/ardatan/graphql-tools/pull/6524)
  [`cf2ce5e`](https://github.com/ardatan/graphql-tools/commit/cf2ce5ed4773087cc324599f2812f4fb91398b21)
  Thanks [@kachkaev](https://github.com/kachkaev)! - Make two types compatible with strict tsc
  config

## 10.5.4

### Patch Changes

- [`0286437`](https://github.com/ardatan/graphql-tools/commit/02864374aa25c4b326673347d4f683ce30af3703)
  Thanks [@ardatan](https://github.com/ardatan)! - Improve directive extraction

## 10.5.3

### Patch Changes

- [`2124d7d`](https://github.com/ardatan/graphql-tools/commit/2124d7de749b722e051fb591bcf9d514bc73fa50)
  Thanks [@ardatan](https://github.com/ardatan)! - Allow invalid path in \`getDirectiveExtensions\`

## 10.5.2

### Patch Changes

- [`07b87ed`](https://github.com/ardatan/graphql-tools/commit/07b87eda0d895c5b39e926a454e01815a407f886)
  Thanks [@ardatan](https://github.com/ardatan)! - Respect `extensionASTNodes` in directable
  GraphQLSchema object

## 10.5.1

### Patch Changes

- [`6291e14`](https://github.com/ardatan/graphql-tools/commit/6291e14668fdda82d9310b171d5ef71001984f1c)
  Thanks [@ardatan](https://github.com/ardatan)! - Add all args from extensions to the AST even if
  they don't exist in the directive def

## 10.5.0

### Minor Changes

- [`8fd7703`](https://github.com/ardatan/graphql-tools/commit/8fd77030b0acf385b845b354f327069c78369d2a)
  Thanks [@ardatan](https://github.com/ardatan)! - Export `getDirectiveExtensions`

## 10.4.0

### Minor Changes

- [`b8bf584`](https://github.com/ardatan/graphql-tools/commit/b8bf584fde87d3064c204d8ac2f9da5b869249c0)
  Thanks [@ardatan](https://github.com/ardatan)! - Introduce \`getDirectiveExtensions\` and refactor
  directive handling in the extensions

## 10.3.4

### Patch Changes

- [#6420](https://github.com/ardatan/graphql-tools/pull/6420)
  [`a867bbc`](https://github.com/ardatan/graphql-tools/commit/a867bbc9b5b91e89a09447797b4c02e22e47ddb4)
  Thanks [@ardatan](https://github.com/ardatan)! - `mapAsyncIterator` now accepts `AsyncIterable`

## 10.3.3

### Patch Changes

- [#6385](https://github.com/ardatan/graphql-tools/pull/6385)
  [`d0f7d75`](https://github.com/ardatan/graphql-tools/commit/d0f7d75558a79c48a143fdce745488ef82886c39)
  Thanks [@tobiasdiez](https://github.com/tobiasdiez)! - remove generic package export

- Updated dependencies
  [[`d0f7d75`](https://github.com/ardatan/graphql-tools/commit/d0f7d75558a79c48a143fdce745488ef82886c39)]:
  - cross-inspect@1.0.1

## 10.3.2

### Patch Changes

- [`a276ba8`](https://github.com/ardatan/graphql-tools/commit/a276ba83cf7e2aa1c0f81454591a794d6efb8c2a)
  Thanks [@ardatan](https://github.com/ardatan)! - Respect directive extensions on \`pruneSchema\`

## 10.3.1

### Patch Changes

- [#6325](https://github.com/ardatan/graphql-tools/pull/6325)
  [`9792e80`](https://github.com/ardatan/graphql-tools/commit/9792e80fdd6ecbe57541324282dd06573ce5bc77)
  Thanks [@ardatan](https://github.com/ardatan)! - Make the executor disposable optional

## 10.3.0

### Minor Changes

- [#6323](https://github.com/ardatan/graphql-tools/pull/6323)
  [`cacf20f`](https://github.com/ardatan/graphql-tools/commit/cacf20f8dbe4ec5dce0d5fd87e37cf69ef9b177e)
  Thanks [@ardatan](https://github.com/ardatan)! - Implement Symbol.dispose or Symbol.asyncDispose
  to make \`Executor\`s \`Disposable\`

## 10.2.3

### Patch Changes

- [#6278](https://github.com/ardatan/graphql-tools/pull/6278)
  [`66c99d9`](https://github.com/ardatan/graphql-tools/commit/66c99d9c9e480cc4e1569b032952caea0ff69c0c)
  Thanks [@ardatan](https://github.com/ardatan)! - Handle `@defer`

## 10.2.2

### Patch Changes

- [#6238](https://github.com/ardatan/graphql-tools/pull/6238)
  [`0f7059b`](https://github.com/ardatan/graphql-tools/commit/0f7059beb218d0012c48e121c55e7db386796bee)
  Thanks [@ardatan](https://github.com/ardatan)! - If the given objects are arrays with the same
  length, merge the elements.

  ```ts
  const a = [{ a: 1 }, { b: 2 }]
  const b = [{ c: 3 }, { d: 4 }]
  const result = mergeDeep(a, b) // [{ a: 1, c: 3 }, { b: 2, d: 4 }]
  ```

## 10.2.1

### Patch Changes

- [#6194](https://github.com/ardatan/graphql-tools/pull/6194)
  [`7368829`](https://github.com/ardatan/graphql-tools/commit/73688291af0c8cb2fe550fe8c74fd8af84cb360f)
  Thanks [@ardatan](https://github.com/ardatan)! - Handle interface objects in a different way

- [#6188](https://github.com/ardatan/graphql-tools/pull/6188)
  [`e10c13a`](https://github.com/ardatan/graphql-tools/commit/e10c13a60e344b9217dc77a7cac50ec447feda7e)
  Thanks [@ardatan](https://github.com/ardatan)! - Add `respectArrayLength` flag to `mergeDeep` so
  instead of concatenating the arrays, elements of them will be merged if they have the same length

## 10.2.0

### Minor Changes

- [#6105](https://github.com/ardatan/graphql-tools/pull/6105)
  [`5567347`](https://github.com/ardatan/graphql-tools/commit/5567347217fdfb72e3f8b389ade6d5912dfb5c95)
  Thanks [@ardatan](https://github.com/ardatan)! - Add `enumValueFilter` and `directiveFilter` to
  `filterSchema`

### Patch Changes

- [#6105](https://github.com/ardatan/graphql-tools/pull/6105)
  [`5567347`](https://github.com/ardatan/graphql-tools/commit/5567347217fdfb72e3f8b389ade6d5912dfb5c95)
  Thanks [@ardatan](https://github.com/ardatan)! - Handle fields in unmerged types as both isolated
  and non-isolated fields

## 10.1.3

### Patch Changes

- [#6055](https://github.com/ardatan/graphql-tools/pull/6055)
  [`4093f70`](https://github.com/ardatan/graphql-tools/commit/4093f7043a195fda1f2f8315e3cb1d4d05723415)
  Thanks [@enisdenjo](https://github.com/enisdenjo)! - Disallow new lines in paths when checking
  with `isValidPath`

  A string may sometimes look like a path but is not (like an SDL of a simple GraphQL schema). To
  make sure we don't yield false-positives in such cases, we disallow new lines in paths (even
  though most Unix systems support new lines in file names).

## 10.1.2

### Patch Changes

- [`fff2399`](https://github.com/ardatan/graphql-tools/commit/fff2399fc42cdf41d88925fe1f6681c68f002846)
  Thanks [@ardatan](https://github.com/ardatan)! - Respect `toJSON` in `astFromValueUntyped`

## 10.1.1

### Patch Changes

- [#5931](https://github.com/ardatan/graphql-tools/pull/5931)
  [`baf3c28`](https://github.com/ardatan/graphql-tools/commit/baf3c28f43dcfafffd15386daeb153bc2895c1b3)
  Thanks [@henryqdineen](https://github.com/henryqdineen)! - fix filterSchema argument filter for
  schema with non-default root types

## 10.1.0

### Minor Changes

- [#5924](https://github.com/ardatan/graphql-tools/pull/5924)
  [`f3ea7a5`](https://github.com/ardatan/graphql-tools/commit/f3ea7a59eecd40ba3928317aee159c79aa93e29e)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - Add `onEnd` on `mapAsyncIterator`.

## 10.0.13

### Patch Changes

- [#5795](https://github.com/ardatan/graphql-tools/pull/5795)
  [`f85c093`](https://github.com/ardatan/graphql-tools/commit/f85c093a8dd033efc613b93c25d15cfb0c2df7d3)
  Thanks [@shYkiSto](https://github.com/shYkiSto)! - prevent race conditions when validating
  documents

## 10.0.12

### Patch Changes

- [`5ae0394`](https://github.com/ardatan/graphql-tools/commit/5ae039445b07fd11dea1f2b5a6a4154ad4f2a6ab)
  Thanks [@ardatan](https://github.com/ardatan)! - Print comments as blocks

## 10.0.11

### Patch Changes

- [#4886](https://github.com/ardatan/graphql-tools/pull/4886)
  [`d3fe8d8c`](https://github.com/ardatan/graphql-tools/commit/d3fe8d8c153e94de9294bff5fe3128607bb102bc)
  Thanks [@ldiqual](https://github.com/ardatan)! - Print debug timer logs by respecting the filters
  in DEBUG env var

## 10.0.10

### Patch Changes

- [`a570a601`](https://github.com/ardatan/graphql-tools/commit/a570a601d91456ca81e3a26a5e3cb339edd11a62)
  Thanks [@ardatan](https://github.com/ardatan)! - Add respectArrays flag to extensions merging

## 10.0.9

### Patch Changes

- [`e1fb8bb8`](https://github.com/ardatan/graphql-tools/commit/e1fb8bb85b2c075ca37d510d5ffd56031d8898da)
  Thanks [@ardatan](https://github.com/ardatan)! - Merge directives in the extensions

## 10.0.8

### Patch Changes

- [`accd58fd`](https://github.com/ardatan/graphql-tools/commit/accd58fdcf2698422f7e99173206168a84fe17a8)
  Thanks [@ardatan](https://github.com/ardatan)! - Extract `inspect` into the new `cross-inspect`
  package

- Updated dependencies
  [[`accd58fd`](https://github.com/ardatan/graphql-tools/commit/accd58fdcf2698422f7e99173206168a84fe17a8)]:
  - cross-inspect@1.0.0

## 10.0.7

### Patch Changes

- [`b4c17591`](https://github.com/ardatan/graphql-tools/commit/b4c175911bf616e3df6b4fe64c6a169b0dc4d0c7)
  Thanks [@ardatan](https://github.com/ardatan)! - Convert GraphQLError like originalError property
  to a GraphQLError

## 10.0.6

### Patch Changes

- [`c52de863`](https://github.com/ardatan/graphql-tools/commit/c52de8638edeec3de6dadff6f3e66f99db16ed78)
  Thanks [@ardatan](https://github.com/ardatan)! - fix isValid path regex for paths including =
  #5551

## 10.0.5

### Patch Changes

- [`a59fb765`](https://github.com/ardatan/graphql-tools/commit/a59fb765a1256b914f1728283d793d61b66bdf89)
  Thanks [@ardatan](https://github.com/ardatan)! - Optimizations to get better performance in query
  planning

## 10.0.4

### Patch Changes

- [#5444](https://github.com/ardatan/graphql-tools/pull/5444)
  [`c1afb545`](https://github.com/ardatan/graphql-tools/commit/c1afb5452d2df1e9fa5553ba024d77a00e0d9398)
  Thanks [@kennyjwilli](https://github.com/kennyjwilli)! - Exports the `DirectableGraphQLObject`
  type.

## 10.0.3

### Patch Changes

- [#5398](https://github.com/ardatan/graphql-tools/pull/5398)
  [`be3411c7`](https://github.com/ardatan/graphql-tools/commit/be3411c7fa95b0c0a85e516450314038fae85e3a)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - incremental merge also merges
  extensions

## 10.0.2

### Patch Changes

- [#5396](https://github.com/ardatan/graphql-tools/pull/5396)
  [`bb8f169e`](https://github.com/ardatan/graphql-tools/commit/bb8f169e21a8a7002b66d3bc6e4e4b40cc2a5f5c)
  Thanks [@ardatan](https://github.com/ardatan)! - dependencies updates:
  - Added dependency [`dset@^3.1.2` ↗︎](https://www.npmjs.com/package/dset/v/3.1.2) (to
    `dependencies`)

- [#5396](https://github.com/ardatan/graphql-tools/pull/5396)
  [`bb8f169e`](https://github.com/ardatan/graphql-tools/commit/bb8f169e21a8a7002b66d3bc6e4e4b40cc2a5f5c)
  Thanks [@ardatan](https://github.com/ardatan)! - Move the merging logic of incremental results to
  the utils package

## 10.0.1

### Patch Changes

- [`dcdc6eb7`](https://github.com/ardatan/graphql-tools/commit/dcdc6eb787ca77d741d98d68b70d4083f4d72b91)
  Thanks [@ardatan](https://github.com/ardatan)! - Support BigInt values

## 10.0.0

### Major Changes

- [#5274](https://github.com/ardatan/graphql-tools/pull/5274)
  [`944a68e8`](https://github.com/ardatan/graphql-tools/commit/944a68e8becf9c86b4c97fd17c372d98a285b955)
  Thanks [@ardatan](https://github.com/ardatan)! - Drop Node 14 support. Require Node.js `>= 16`

- [#5274](https://github.com/ardatan/graphql-tools/pull/5274)
  [`944a68e8`](https://github.com/ardatan/graphql-tools/commit/944a68e8becf9c86b4c97fd17c372d98a285b955)
  Thanks [@ardatan](https://github.com/ardatan)! - `AggregateError` is no longer exported from
  `@graphql-tools/utils`. You can use the native `AggregateError` instead.

## 9.2.1

### Patch Changes

- [`b5c8f640`](https://github.com/ardatan/graphql-tools/commit/b5c8f6407b74466ed0d2989000458cb59239e9af)
  Thanks [@ardatan](https://github.com/ardatan)! - Do not use a global `WeakMap` for `memoize2of4`,
  and introduce `memoize2of5`

## 9.2.0

### Minor Changes

- [`a94217e9`](https://github.com/ardatan/graphql-tools/commit/a94217e920c5d6237471ab6ad4d96cf230984177)
  Thanks [@ardatan](https://github.com/ardatan)! - Support TypedDocumentNode in ExecutionRequest

### Patch Changes

- [#5016](https://github.com/ardatan/graphql-tools/pull/5016)
  [`62d074be`](https://github.com/ardatan/graphql-tools/commit/62d074be48779b1e096e056ca1233822c421dc99)
  Thanks [@mayrn-techdivision](https://github.com/mayrn-techdivision)! - Fixes introspection query
  issues when visiting field '\_\_type'

## 9.1.4

### Patch Changes

- [#4961](https://github.com/ardatan/graphql-tools/pull/4961)
  [`e3ec35ed`](https://github.com/ardatan/graphql-tools/commit/e3ec35ed27d4a329739c8da6be06ce74c8f25591)
  Thanks [@gilgardosh](https://github.com/gilgardosh)! - Bug fix: better handle array field types
  used for alias field names

## 9.1.3

### Patch Changes

- [#4887](https://github.com/ardatan/graphql-tools/pull/4887)
  [`904fe770`](https://github.com/ardatan/graphql-tools/commit/904fe770a355ee3d79464c3bbf0375d2dcd64759)
  Thanks [@ardatan](https://github.com/ardatan)! - Fix leak on Node 14 and add cancellation to async
  iterables correctly

## 9.1.2

### Patch Changes

- [`13c24883`](https://github.com/ardatan/graphql-tools/commit/13c24883004d5330f7402cb20566e37535c5729b)
  Thanks [@ardatan](https://github.com/ardatan)! - Fix handling argument values in gateway request

## 9.1.1

### Patch Changes

- [#4842](https://github.com/ardatan/graphql-tools/pull/4842)
  [`7411a5e7`](https://github.com/ardatan/graphql-tools/commit/7411a5e71a8138d9ccfe907b1fb01e62fcbb0cdb)
  Thanks [@charlypoly](https://github.com/charlypoly)! - Fix validation swallowing fragments on
  naming conflicts

## 9.1.0

### Minor Changes

- [#4827](https://github.com/ardatan/graphql-tools/pull/4827)
  [`c0639dd0`](https://github.com/ardatan/graphql-tools/commit/c0639dd0065db1b5bcedaabf58b11945714bab8d)
  Thanks [@ardatan](https://github.com/ardatan)! - TypeError and all other GraphQLError s from
  argument value parsing should return 400

## 9.0.1

### Patch Changes

- [`d83b1960`](https://github.com/ardatan/graphql-tools/commit/d83b19605be71481ccf8effd80d5254423ea811a)
  Thanks [@ardatan](https://github.com/ardatan)! - Fix @stream support

## 9.0.0

### Major Changes

- [#4801](https://github.com/ardatan/graphql-tools/pull/4801)
  [`8f6d3efc`](https://github.com/ardatan/graphql-tools/commit/8f6d3efc92b25236f5a3a761ea7ba2f0a7c7f550)
  Thanks [@ardatan](https://github.com/ardatan)! - _BREAKING_: `checkValidationErrors` has been
  dropped and `validateGraphQlDocuments` now accepts `DocumentNode[]` instead and it throws the
  original `GraphQLError`s with the correct stack trace

- [#4796](https://github.com/ardatan/graphql-tools/pull/4796)
  [`80836fa7`](https://github.com/ardatan/graphql-tools/commit/80836fa78af3c6e61c61fe4d3bc52831b2c58931)
  Thanks [@saihaj](https://github.com/saihaj)! - update `collectFields` to support collecting
  deffered values

### Minor Changes

- [#4796](https://github.com/ardatan/graphql-tools/pull/4796)
  [`80836fa7`](https://github.com/ardatan/graphql-tools/commit/80836fa78af3c6e61c61fe4d3bc52831b2c58931)
  Thanks [@saihaj](https://github.com/saihaj)! - add `@defer` directive

- [#4796](https://github.com/ardatan/graphql-tools/pull/4796)
  [`80836fa7`](https://github.com/ardatan/graphql-tools/commit/80836fa78af3c6e61c61fe4d3bc52831b2c58931)
  Thanks [@saihaj](https://github.com/saihaj)! - export collect field helpers

- [#4796](https://github.com/ardatan/graphql-tools/pull/4796)
  [`80836fa7`](https://github.com/ardatan/graphql-tools/commit/80836fa78af3c6e61c61fe4d3bc52831b2c58931)
  Thanks [@saihaj](https://github.com/saihaj)! - add `@stream` directive

## 8.13.1

### Patch Changes

- [#4795](https://github.com/ardatan/graphql-tools/pull/4795)
  [`f7daf777`](https://github.com/ardatan/graphql-tools/commit/f7daf7777cc214801886e4a45c0389bc5837d175)
  Thanks [@glasser](https://github.com/glasser)! - Fix build break in v8.13.0 in some ESM
  environments.

## 8.13.0

### Minor Changes

- [#4778](https://github.com/ardatan/graphql-tools/pull/4778)
  [`df5848b8`](https://github.com/ardatan/graphql-tools/commit/df5848b85102827f004f23aded7cf802cdcde00f)
  Thanks [@saihaj](https://github.com/saihaj)! - add isIterableObject, isObjectLike, isPromise,
  promiseReduce, hasOwnProperty

- [#4778](https://github.com/ardatan/graphql-tools/pull/4778)
  [`df5848b8`](https://github.com/ardatan/graphql-tools/commit/df5848b85102827f004f23aded7cf802cdcde00f)
  Thanks [@saihaj](https://github.com/saihaj)! - add `Path` util from `graphql/jsutils`

### Patch Changes

- [#4778](https://github.com/ardatan/graphql-tools/pull/4778)
  [`df5848b8`](https://github.com/ardatan/graphql-tools/commit/df5848b85102827f004f23aded7cf802cdcde00f)
  Thanks [@saihaj](https://github.com/saihaj)! - improve inpsect util

## 8.12.0

### Minor Changes

- [#4706](https://github.com/ardatan/graphql-tools/pull/4706)
  [`43c736bd`](https://github.com/ardatan/graphql-tools/commit/43c736bd1865c00898966a7ed14060496c9e6a0c)
  Thanks [@ardatan](https://github.com/ardatan)! - Do not throw duplicate type error name while
  rewiring types

## 8.11.0

### Minor Changes

- [#4661](https://github.com/ardatan/graphql-tools/pull/4661)
  [`403ed450`](https://github.com/ardatan/graphql-tools/commit/403ed4507eff7cd509f410f7542a702da72e1a9a)
  Thanks [@nicolaslt](https://github.com/nicolaslt)! - Add getArgumentsWithDirectives

### Patch Changes

- [#4694](https://github.com/ardatan/graphql-tools/pull/4694)
  [`71cb4fae`](https://github.com/ardatan/graphql-tools/commit/71cb4faeb0833a228520a7bc2beed8ac7274443f)
  Thanks [@dimatill](https://github.com/dimatill)! - Fix pruneSchema to not remove type that is used
  only as a directive argument type

## 8.10.1

### Patch Changes

- [#4673](https://github.com/ardatan/graphql-tools/pull/4673)
  [`4fe3d9c0`](https://github.com/ardatan/graphql-tools/commit/4fe3d9c037e9c138bd8a9b04b3977d74eba32c97)
  Thanks [@thgreasi](https://github.com/thgreasi)! - Fix typings for TypeScript 4.8

## 8.10.0

### Minor Changes

- [#4643](https://github.com/ardatan/graphql-tools/pull/4643)
  [`2609d71f`](https://github.com/ardatan/graphql-tools/commit/2609d71f7c3a0ef2b381c51d9ce60b0de49f9b27)
  Thanks [@ardatan](https://github.com/ardatan)! - Revert the breaking change introduced in
  `@graphql-tools/merge`

## 8.9.1

### Patch Changes

- [#4624](https://github.com/ardatan/graphql-tools/pull/4624)
  [`e3167edc`](https://github.com/ardatan/graphql-tools/commit/e3167edc98172fda88ce2306c10c7d4a23d91d67)
  Thanks [@n1ru4l](https://github.com/n1ru4l)! - Fix CommonJS TypeScript resolution with
  `moduleResolution` `node16` or `nodenext`

## 8.9.0

### Minor Changes

- 2a3b45e3: Allow `&` in filenames.

  Related to https://github.com/dotansimha/graphql-code-generator/issues/6174

## 8.8.0

### Minor Changes

- d76a299c: Support TypeScript module resolution.

### Patch Changes

- a0abbbcd: fix(visitResult): handle introspection fields correctly with an introspection query
  result

## 8.7.0

### Minor Changes

- 4914970b: `mergeSchemas` was skipping `defaultFieldResolver` and `defaultMergedResolver` by
  default while extracting resolvers for each given schema to reduce the overhead. But this doesn't
  work properly if you mix wrapped schemas and local schemas. So new `includeDefaultMergedResolver`
  flag is introduced in `getResolversFromSchema` to put default "proxy" resolvers in the extracted
  resolver map for `mergeSchemas`.

  This fixes an issue with alias issue, so nested aliased fields weren't resolved properly because
  of the missing `defaultMergedResolver` in the final merged schema which should come from the
  wrapped schema.

## 8.6.13

### Patch Changes

- 041c5ba1: Use caret range for the tslib dependency

## 8.6.12

### Patch Changes

- da7ad43b: Fix GraphQL v17 incompatibility issues and introduce `createGraphQLError` helper
  function for backwards compatibility.

## 8.6.11

### Patch Changes

- c0762ee3: Incoming GraphQL v17 compatibility #4468

## 8.6.10

### Patch Changes

- 0fc510cb: Interface implementations should be included when a return type is an interface.

## 8.6.9

### Patch Changes

- 31a33e2b: pruneSchema will no longer removed used input object type.

## 8.6.8

### Patch Changes

- cb238877: pruneSchema will now prune unused implementations of interfaces

## 8.6.7

### Patch Changes

- 0bbb1769: Refine generic typings using `extends X` when appropriate

  Typescript 4.7 has stricter requirements around generics which is explained well in the related
  PR: https://github.com/microsoft/TypeScript/pull/48366

  These changes resolve the errors that these packages will face when attempting to upgrade to TS
  4.7 (still in beta at the time of writing this). Landing these changes now will allow other TS
  libraries which depend on these packages to experiment with TS 4.7 in the meantime.

## 8.6.6

### Patch Changes

- 904c0847: Support deprecated directive on enum values

## 8.6.5

### Patch Changes

- be2c02d7: fix(utils): use 3 as inspect recursive depth

## 8.6.4

### Patch Changes

- d36d530b: fix(utils): pass the value as-is if it cannot be parsed by the actual type

## 8.6.3

### Patch Changes

- 3da3d66c: fix - align versions

## 8.6.2

### Patch Changes

- 18341363: feat(visitResult): ignore if field not present in visited object

## 8.6.1

### Patch Changes

- 43a60f93: Improve getArgumentValues check for null values
- 20e1058b: fix pruneSchema

  Schema pruning must be done in rounds, as pruning types will automatically prune any fields that
  rely on them (within mapSchema), but then the empty types may also require pruning.

## 8.6.0

### Minor Changes

- 69b316c2: feat(utils): more withCancel utils

## 8.5.5

### Patch Changes

- 7b5d72c5: enhance(utils): better typing for withCancel

## 8.5.4

### Patch Changes

- 51315610: enhance: avoid using globalThis

## 8.5.3

### Patch Changes

- 960e178a: fix: isAsyncIterable should check if it is an object with iterator factory function
- 947a3fe0: enhance(utils): show error with details in inspect fn

## 8.5.2

### Patch Changes

- 233e0379: fix(utils): respect new specifiedByURL of GraphQL v16

## 8.5.1

### Patch Changes

- 4bfb3428: enhance: use ^ for tslib dependency

## 8.5.0

### Minor Changes

- ad04dc79: enhance: make operationType optional

## 8.4.0

### Minor Changes

- 149afddb: fix: getting ready for GraphQL v16

## 8.3.0

### Minor Changes

- 58262be7: feat(utils): export createDefaultRules

## 8.2.5

### Patch Changes

- 1043219f: fix implicit dependencies

## 8.2.4

### Patch Changes

- 014937db: batch-execute enhancements:
  - fixes bugs with batched fragment definitions
  - unpathed errors are now returned for all batch results
  - the "graphqlTools" prefix is simplified down to just "\_"
  - new tests and documentation

## 8.2.3

### Patch Changes

- da157d62: fix(utils): Avoid processing read-only properties on visitData method

## 8.2.2

### Patch Changes

- d4918a78: fix(commentDescriptions): handle descriptions and comments correctly during merge

## 8.2.1

### Patch Changes

- 50609df8: fix(utils): print specifiedBy directive correctly
- be6fdb88: fix(utils): bring back breaking change for fixSchemaAst

## 8.2.0

### Minor Changes

- c5b0719c: enhance(utils): copy inspect util from graphql-js
- c5b0719c: feat: GraphQL v16 support
- c5b0719c: enhance(utils): move memoize functions to utils
- c5b0719c: enhance(utils): copy collectFields from graphql-js@16 for backwards compat

### Patch Changes

- c5b0719c: enhance(utils): memoize root types utility functions

## 8.1.2

### Patch Changes

- c8c13ed1: enhance: remove TypeMap and small improvements

## 8.1.1

### Patch Changes

- 2c807ddb: enhance(buildOperationNodeForField): mutation response return a field of type Query

## 8.1.0

### Minor Changes

- b9684631: feat(validate-documents): more clear error messages with stack
- 67691b78: - `schemaExtensions` option has been added to `mergeSchemas`, `makeExecutableSchema` and
  `stitchSchemas` configurations

  Breaking Changes;
  - Move `mergeSchemas` and `MergeSchemasConfig` from `@graphql-tools/merge` to
    `@graphql-tools/schema` package to prevent circular dependency between them.
  - `mergeSchemasAsync` has been removed.
  - Move `NamedDefinitionNode`, `resetComments`, `collectComment`, `pushComment` and `printComment`
    from `@graphql-tools/merge` to `@graphql-tools/utils`.

### Patch Changes

- 9ede806a: enhance(utils): use inspect from graphql-js instead of node:util #3324

## 8.0.2

### Patch Changes

- 04830049: fix(utils): support old TypeScript versions

## 8.0.1

### Patch Changes

- b823dbaf: fix(utils): fix AggregateErrorConstructor type issue

## 8.0.0

### Major Changes

- af9a78de: BREAKING CHANGE
  - Now each loader handles glob patterns internally and returns an array of `Source` object instead
    of single `Source`

  - GraphQL Tag Pluck now respects code locations and returns graphql-js `Source` objects for each
    found code block

  - Thanks to the one above, `CodeFileLoader` now returns different `Source` objects for each found
    SDL code block.

- 7d3e3006: BREAKING CHANGE
  - Remove `fieldToFieldConfig`, `argsToFieldConfigArgument` and `argumentToArgumentConfig`
  - - You can use `.toConfig` method instead for each.
- 7d3e3006: BREAKING CHANGE
  - Legacy Schema Directives and Directive Resolvers have been removed
  - - You can check the new method for both;
  - - - https://www.graphql-tools.com/docs/schema-directives
- dae6dc7b: refactor: ExecutionParams type replaced by Request type

  rootValue property is now a part of the Request type.

  When delegating with delegateToSchema, rootValue can be set multiple ways:
  - when using a custom executor, the custom executor can utilize a rootValue in whichever custom
    way it specifies.
  - when using the default executor (execute/subscribe from graphql-js): -- rootValue can be passed
    to delegateToSchema via a named option -- rootValue can be included within a subschemaConfig --
    otherwise, rootValue is inferred from the originating schema

  When using wrapSchema/stitchSchemas, a subschemaConfig can specify the createProxyingResolver
  function which can pass whatever rootValue it wants to delegateToSchema as above.

- 6877b913: BREAKING CHANGES;

  `mergeDeep` now takes an array of sources instead of set of parameters as input and it takes an
  additional flag to enable prototype merging Instead of `mergeDeep(...sources)` =>
  `mergeDeep(sources)`

- c42e811d: BREAKING CHANGES;
  - Rename `Request` to `ExecutionRequest`
  - Add required `operationType: OperationTypeNode` field in `ExecutionRequest`
  - Add `context` in `createRequest` and `createRequestInfo` instead of `delegateToSchema`

  > It doesn't rely on info.operation.operationType to allow the user to call an operation from
  > different root type. And it doesn't call getOperationAST again and again to get operation type
  > from the document/operation because we have it in Request and ExecutionParams
  > https://github.com/ardatan/graphql-tools/pull/3166/files#diff-d4824895ea613dcc1f710c3ac82e952fe0ca12391b671f70d9f2d90d5656fdceR38

  Improvements;
  - Memoize `defaultExecutor` for a single `GraphQLSchema` so allow `getBatchingExecutor` to memoize
    `batchingExecutor` correctly.
  - And there is no different `defaultExecutor` is created for `subscription` and other operation
    types. Only one executor is used.

  > Batch executor is memoized by `executor` reference but `createDefaultExecutor` didn't memoize
  > the default executor so this memoization wasn't working correctly on `batch-execute` side.
  > https://github.com/ardatan/graphql-tools/blob/remove-info-executor/packages/batch-execute/src/getBatchingExecutor.ts#L9

- 7d3e3006: BREAKING CHANGE
  - Now it uses the native
    [`AggregateError`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AggregateError)
    implementation. The major difference is the individual errors are kept under `errors` property
    instead of the object itself with `Symbol.iterator`.
  ```js
  // From;
  for (const error of aggregateError)
  // To;
  for (const error of aggregateError.errors)
  ```
- 8c8d4fc0: BREAKING CHANGE: remove cloneSchema
- 7d3e3006: BREAKING CHANGE
  - No longer exports `debugLog` but uses `console.log` directly only if `DEBUG` is available under
    `process.env`
- 7d3e3006: BREAKING CHANGE
  - No longer applies `camelCase` naming convention in `buildOperationNodeForField`
- 74581cf3: fix(getDirectives): preserve order around repeatable directives

  BREAKING CHANGE: getDirectives now always return an array of individual DirectiveAnnotation
  objects consisting of `name` and `args` properties.

  New useful function `getDirective` returns an array of objects representing any args for each use
  of a single directive (returning the empty object `{}` when a directive is used without
  arguments).

  Note: The `getDirective` function returns an array even when the specified directive is
  non-repeatable. This is because one use of this function is to throw an error if more than one
  directive annotation is used for a non repeatable directive!

  When specifying directives in extensions, one can use either the old or new format.

- c0ca3190: BREAKING CHANGE
  - Remove Subscriber and use only Executor
  - - Now `Executor` can receive `AsyncIterable` and subscriptions will also be handled by
      `Executor`. This is a future-proof change for defer, stream and live queries
- 7d3e3006: BREAKING CHANGE
  - No longer exports `SchemaVisitor`, `visitSchema` and `VisitSchemaKind`
  - - Use [`mapSchema`](https://www.graphql-tools.com/docs/schema-directives/#full-mapschema-api)
      instead

### Minor Changes

- 9c26b847: enhance(loaders): remove optional methods from the Loader interface
- 7d3e3006: feat(utils): Respect operationName and rootValue in ExecutionParams

### Patch Changes

- 982c8f53: enhance(utils): refactor, cleanup and remove extra work

## 7.10.0

### Minor Changes

- e632c5d1: Make executors not generic over context types

### Patch Changes

- 99f092fd: fix(getResolversFromSchema) Fix resolvers for type names starting with a single
  underscore.

## 7.9.1

### Patch Changes

- be23817f: enhance(utils): do not extract default resolvers

## 7.9.0

### Minor Changes

- 20d2c7bc: feat(utils): add withCancel

## 7.8.1

### Patch Changes

- dbdb78e0: fix(visitResult): don't throw on encountering \_\_typename in request (#2860)

## 7.8.0

### Minor Changes

- 03c579b1: enhance(utils): astFromDirective doesn't need schema anymore

## 7.7.3

### Patch Changes

- d2a17c70: enhance(printSchemaWithDirectives): show directives before other definitions #2752

## 7.7.2

### Patch Changes

- a4f1ee58: \_\_ is reserved for introspection

## 7.7.1

### Patch Changes

- 194ac370: fix(utils): add createSchemaDefinition again to fix breaking change

## 7.7.0

### Minor Changes

- 58fd4b28: feat(types): add TContext to stitchSchemas and executor

### Patch Changes

- 43da6b59: enhance(merge): reduce number of iterations

## 7.6.0

### Minor Changes

- 5b637e2f: Add generic pruning filter option

## 7.5.2

### Patch Changes

- de16fff4: Fix pruneSchema with unimplemented interfaces

## 7.5.1

### Patch Changes

- 33d1b9e7: Fix pruneSchema with unused interfaces

## 7.5.0

### Minor Changes

- 219ed392: enhance(utils): Extract getDocumentNodeFromSchema from printSchemaWithDirectives

### Patch Changes

- 219ed392: fix(utils): fix missing default value of input object type field
- 219ed392: fix(utils): print specifiedBy directive definitions correctly

## 7.4.0

### Minor Changes

- 8f331aaa: enhance(utils): Extract getDocumentNodeFromSchema from printSchemaWithDirectives

### Patch Changes

- 8f331aaa: fix(utils): fix missing default value of input object type field

## 7.3.0

### Minor Changes

- 6387572c: feat(utils): export astFrom\* helper functions

## 7.2.6

### Patch Changes

- e53f97b3: fix(utils): provide `{ done: true }` from iterator when complete is called on observer
  in observableToAsyncIterable

## 7.2.5

### Patch Changes

- 4fc05eb7: Fixes the handling of repeatable directives in the `getDirectives` method. Previously
  repeatable directives were nested and duplicated. They will now return as a flat array map:

  ```graphql
  @mydir(arg: "first") @mydir(arg: "second")
  ```

  translates into:

  ```js
  {
    mydir: [{ arg: 'first' }, { arg: 'second' }]
  }
  ```

## 7.2.4

### Patch Changes

- 6e50d9fc: enhance(stitching-directives): use keyField

  When using simple keys, i.e. when using the keyField argument to `@merge`, the keyField can be
  added implicitly to the types' key. In most cases, therefore, `@key` should not be required at
  all.

## 7.2.3

### Patch Changes

- 3d1340a3: fix(printSchemaWithDirectives): typo

## 7.2.2

### Patch Changes

- 63ab0034: fix(printSchemaWithDirectives): should print directives where used, even if directives
  themselves are not defined within the schema.

## 7.2.1

### Patch Changes

- 270046a1: fix(TransformInputObjectFields): transform variables #2353

## 7.2.0

### Minor Changes

- c3996f60: enhance(utils): support code-first schemas by allowing directives to be read from
  extensions

### Patch Changes

- c3996f60: fix(stitchingDirectives): complete support for code first schemas
- c3996f60: fix(printSchemaWithDirectives): should work for code-first schemas as well
- c3996f60: enhance(utils) filter root field arguments with filterSchema

## 7.1.6

### Patch Changes

- cd5da458: fix(utils): fix crashes when return null while visitSchema

## 7.1.5

### Patch Changes

- 298cd39e: fix(url-loader): do not fail multipart request when null variable given

## 7.1.4

### Patch Changes

- 4240a959: fix(utils): fix Observable signature for observableToAsyncIterator

## 7.1.3

### Patch Changes

- 6165c827: Trow on SDL syntax errors

## 7.1.2

### Patch Changes

- 21da6904: fix release

## 7.1.1

### Patch Changes

- b48a91b1: add ability to specify merge config within subschemas using directives

## 7.1.0

### Minor Changes

- 4f5a4efe: enhance(schema): add some options to improve schema creation performance

## 7.0.2

### Patch Changes

- e3176633: fix(utils): revert to old observableToAsyncIterable return type

## 7.0.1

### Patch Changes

- 8133a907: fix(utils): Remove \$ from invalidPathRegex
- 2b6c813e: fix(utils): fix typing mismatch between linkToSubscriber and observableToAsyncIterable

## 7.0.0

### Major Changes

- be1a1575: ## Breaking Changes:

  #### Schema Generation and Decoration API (`@graphql-tools/schema`)
  - Resolver validation options should now be set to `error`, `warn` or `ignore` rather than `true`
    or `false`. In previous versions, some of the validators caused errors to be thrown, while some
    issued warnings. This changes brings consistency to validator behavior.

  - The `allowResolversNotInSchema` has been renamed to `requireResolversToMatchSchema`, to
    harmonize the naming convention of all the validators. The default setting of
    `requireResolversToMatchSchema` is `error`, matching the previous behavior.

  #### Schema Delegation (`delegateToSchema` & `@graphql-tools/delegate`)
  - The `delegateToSchema` return value has matured and been formalized as an `ExternalObject`, in
    which all errors are integrated into the GraphQL response, preserving their initial path. Those
    advanced users accessing the result directly will note the change in error handling. This also
    allows for the deprecation of unnecessary helper functions including `slicedError`, `getErrors`,
    `getErrorsByPathSegment` functions. Only external errors with missing or invalid paths must
    still be preserved by annotating the remote object with special properties. The new
    `getUnpathedErrors` function is therefore necessary for retrieving only these errors. Note also
    the new `annotateExternalObject` and `mergeExternalObjects` functions, as well as the renaming
    of `handleResult` to `resolveExternalValue`.

  - Transform types and the `applySchemaTransforms` are now relocated to the `delegate` package;
    `applyRequestTransforms`/`applyResultTransforms` functions have been deprecated, however, as
    this functionality has been replaced since v6 by the `Transformer` abstraction.

  - The `transformRequest`/`transformResult` methods are now provided additional `delegationContext`
    and `transformationContext` arguments -- these were introduced in v6, but previously optional.

  - The `transformSchema` method may wish to create additional delegating resolvers and so it is now
    provided the `subschemaConfig` and final (non-executable) `transformedSchema` parameters. As in
    v6, the `transformSchema` is kicked off once to produce the non-executable version, and then, if
    a wrapping schema is being generated, proxying resolvers are created with access to the
    (non-executable) initial result. In v7, the individual `transformSchema` methods also get access
    to the result of the first run, if necessary, they can create additional wrapping schema
    proxying resolvers.

  - `applySchemaTransforms` parameters have been updated to match and support the `transformSchema`
    parameters above.

  #### Remote Schemas & Wrapping (`wrapSchema`, `makeRemoteExecutableSchema`, and `@graphql-tools/wrap`)
  - `wrapSchema` and `generateProxyingResolvers` now only take a single options argument with named
    properties of type `SubschemaConfig`. The previously possible shorthand version with first
    argument consisting of a `GraphQLSchema` and second argument representing the transforms should
    be reworked as a `SubschemaConfig` object.

  - Similarly, the `ICreateProxyingResolverOptions` interface that provides the options for the
    `createProxyingResolver` property of `SubschemaConfig` options has been adjusted. The `schema`
    property previously could be set to a `GraphQLSchema` or a `SubschemaConfig` object. This
    property has been removed in favor of a `subschemaConfig` property that will always be a
    `SubschemaConfig` object. The `transforms` property has been removed; transforms should be
    included within the `SubschemaConfig` object.`

  - The format of the wrapping schema has solidified. All non-root fields are expected to use
    identical resolvers, either `defaultMergedResolver` or a custom equivalent, with root fields
    doing the hard work of proxying. Support for custom merged resolvers throught
    `createMergedResolver` has been deprecated, as custom merging resolvers conflicts when using
    stitching's type merging, where resolvers are expected to be identical across subschemas.

  - The `WrapFields` transform's `wrappingResolver` option has been removed, as this complicates
    multiple wrapping layers, as well as planned functionality to wrap subscription root fields in
    potentially multiple layers, as the wrapping resolvers may be different in different layers.
    Modifying resolvers can still be performed by use of an additional transform such as
    `TransformRootFields` or `TransformObjectFields`.

  - The `ExtendSchema` transform has been removed, as it is conceptually simpler just to use
    `stitchSchemas` with one subschema.

  - The `ReplaceFieldsWithFragment`, `AddFragmentsByField`, `AddSelectionSetsByField`, and
    `AddMergedTypeSelectionSets` transforms has been removed, as they are superseded by the
    `AddSelectionSets` and `VisitSelectionSets` transforms. The `AddSelectionSets` purposely takes
    parsed SDL rather than strings, to nudge end users to parse these strings at build time (when
    possible), rather than at runtime. Parsing of selection set strings can be performed using the
    `parseSelectionSet` function from `@graphql-tools/utils`.

  #### Schema Stitching (`stitchSchemas` & `@graphql-tools/stitch`)
  - `stitchSchemas`'s `mergeTypes` option is now true by default! This causes the `onTypeConflict`
    option to be ignored by default. To use `onTypeConflict` to select a specific type instead of
    simply merging, simply set `mergeTypes` to false.

  - `schemas` argument has been deprecated, use `subschemas`, `typeDefs`, or `types`, depending on
    what you are stitching.

  - When using batch delegation in type merging, the `argsFromKeys` function is now set only via the
    `argsFromKeys` property. Previously, if `argsFromKeys` was absent, it could be read from `args`.

  - Support for fragment hints has been removed in favor of selection set hints.

  - `stitchSchemas` now processes all `GraphQLSchema` and `SubschemaConfig` subschema input into new
    `Subschema` objects, handling schema config directives such aso`@computed` as well as generating
    the final transformed schema, stored as the `transformedSchema` property, if transforms are
    used. Signatures of the `onTypeConflict`, `fieldConfigMerger`, and `inputFieldConfigMerger` have
    been updated to include metadata related to the original and transformed subschemas. Note the
    property name change for `onTypeConflict` from `schema` to `subschema`.

  #### Mocking (`addMocksToSchema` and `@graphql-tools/mock`)
  - Mocks returning objects with fields set as functions are now operating according to upstream
    graphql-js convention, i.e. these functions take three arguments, `args`, `context`, and `info`
    with `parent` available as `this` rather than as the first argument.

  #### Other Utilities (`@graphql-tools/utils`)
  - `filterSchema`'s `fieldFilter` will now filter _all_ fields across Object, Interface, and Input
    types. For the previous Object-only behavior, switch to the `objectFieldFilter` option.
  - Unused `fieldNodes` utility functions have been removed.
  - Unused `typeContainsSelectionSet` function has been removed, and `typesContainSelectionSet` has
    been moved to the `stitch` package.
  - Unnecessary `Operation` type has been removed in favor of `OperationTypeNode` from upstream
    graphql-js.
  - As above, `applySchemaTransforms`/`applyRequestTransforms`/`applyResultTransforms` have been
    removed from the `utils` package, as they are implemented elsewhere or no longer necessary.

  ## Related Issues
  - proxy all the errors: #1047, #1641
  - better error handling for merges #2016, #2062
  - fix typings #1614
  - disable implicit schema pruning #1817
  - mocks not working for functions #1807

## 6.2.4

### Patch Changes

- 32c3c4f8: Fix duplication of scalar directives in merge
- 533d6d53: Bump all packages to allow adjustments
