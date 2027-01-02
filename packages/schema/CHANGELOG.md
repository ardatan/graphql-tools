# @graphql-tools/schema

## 11.0.13

### Patch Changes

- Updated dependencies [[`e48e4ba`](https://github.com/ardatan/graphql-tools/commit/e48e4baa77a7a02a954a46c5e3b3fb201a055534)]:
  - @graphql-tools/utils@13.2.5
  - @graphql-tools/merge@10.0.13

## 11.0.12

### Patch Changes

- Updated dependencies [[`fbe882b`](https://github.com/ardatan/graphql-tools/commit/fbe882b729e509969178f936ce8dd295039d32a3)]:
  - @graphql-tools/merge@10.0.12

## 11.0.11

### Patch Changes

- Updated dependencies [[`6fe72ed`](https://github.com/ardatan/graphql-tools/commit/6fe72ed5bdfa751304ecaa7684ef400c78c15043)]:
  - @graphql-tools/utils@13.2.4
  - @graphql-tools/merge@10.0.11

## 11.0.10

### Patch Changes

- Updated dependencies [[`9a3f94f`](https://github.com/ardatan/graphql-tools/commit/9a3f94fa82c3a4cfddc4f7506bd5af6e3249670e), [`f0c53dd`](https://github.com/ardatan/graphql-tools/commit/f0c53ddbb6d4f6956f945dba8b9963cbc630df21)]:
  - @graphql-tools/utils@13.2.3
  - @graphql-tools/merge@10.0.10

## 11.0.9

### Patch Changes

- Updated dependencies [[`77d599f`](https://github.com/ardatan/graphql-tools/commit/77d599f3f9aea7de2f52eb574c6267d405dcfc24)]:
  - @graphql-tools/utils@13.2.2
  - @graphql-tools/merge@10.0.9

## 11.0.8

### Patch Changes

- Updated dependencies [[`cc144f6`](https://github.com/ardatan/graphql-tools/commit/cc144f65952233e0e1a5fc8fba56fb79d585bc1d), [`03f8963`](https://github.com/ardatan/graphql-tools/commit/03f8963fe2e0db3c75c679c8cf75686577fce05e)]:
  - @graphql-tools/utils@13.2.1
  - @graphql-tools/merge@10.0.8

## 11.0.7

### Patch Changes

- [#8601](https://github.com/ardatan/graphql-tools/pull/8601) [`902d870`](https://github.com/ardatan/graphql-tools/commit/902d870a74c05f2ccc787b2eb5aa568f5c911b08) Thanks [@ardatan](https://github.com/ardatan)! - `mergeSchemas` and `makeExecutableSchema` now accept `onFieldTypeConflict`, the same callback `mergeTypeDefs` already had.
  
  When two schemas define the same field with different types, default merge throws. When only nullability differs, it keeps the earlier type.
  
  ```graphql
  # first schema
  type Post {
    id: ID!
    title: String!
    content: String!
    published: Boolean!
  }
  
  # second schema
  type Post {
    id: ID!
    title: String
    content: Int
    fieldA: Int
    fieldB: String
  }
  ```
  
  `content: String!` vs `content: Int` throws. `title: String!` vs `title: String` keeps `String!`.
  
  ```ts
  mergeSchemas({
    schemas: [firstSchema, secondSchema],
    onFieldTypeConflict: (_existing, incoming) => incoming,
  });
  ```
  
  The merged `Post` takes `title: String` and `content: Int` from the second schema, keeps `published` from the first, and adds `fieldA` / `fieldB`. Types that exist on only one schema, such as `User` on the first, stay.
  
  The same callback applies to field arguments. Returning the incoming field uses the second schema's argument types and still keeps arguments that exist on only one side. Returning the existing field with `reverseArguments: true` keeps the first schema's argument types and still appends new arguments.
- Updated dependencies [[`6da2904`](https://github.com/ardatan/graphql-tools/commit/6da2904047c9f50309f3c76ce1f5a93f7c846fd3), [`7770067`](https://github.com/ardatan/graphql-tools/commit/7770067cde22f437bf5d4f30f8cf88060a45efda), [`f956bfe`](https://github.com/ardatan/graphql-tools/commit/f956bfee7871fe0ae10b95cb5ca4132739dc08de)]:
  - @graphql-tools/utils@13.2.0
  - @graphql-tools/merge@10.0.7

## 11.0.6

### Patch Changes

- [#8564](https://github.com/ardatan/graphql-tools/pull/8564) [`fe44242`](https://github.com/ardatan/graphql-tools/commit/fe4424220057195c231867ba5523e9c3141064a9) Thanks [@ardatan](https://github.com/ardatan)! - `requireResolversForArgs` (and the other resolver-presence checks) now look for `subscribe` on the schema's subscription type.
  
  On subscriptions, `subscribe` is required and `resolve` is optional. The validator used to look only at `field.resolve`, so a subscription with arguments was reported as missing even when `subscribe` was present. Query and mutation fields still require `resolve`.
- Updated dependencies [[`7fbc6e7`](https://github.com/ardatan/graphql-tools/commit/7fbc6e7fc4640985e97be21d17c1f6e025e7021f), [`5ceed9d`](https://github.com/ardatan/graphql-tools/commit/5ceed9d16fc776fb5a8ec7b5cf2d585f3a0b082e)]:
  - @graphql-tools/utils@13.1.3
  - @graphql-tools/merge@10.0.6

## 11.0.5

### Patch Changes

- Updated dependencies [[`501109b`](https://github.com/ardatan/graphql-tools/commit/501109b28b5b679a2f3d28a50cdaecc41624bee7)]:
  - @graphql-tools/utils@13.1.2
  - @graphql-tools/merge@10.0.5

## 11.0.4

### Patch Changes

- Updated dependencies [[`f87bdf4`](https://github.com/ardatan/graphql-tools/commit/f87bdf4545ad2ce7e59f5e18a852069c804e18b6)]:
  - @graphql-tools/utils@13.1.1
  - @graphql-tools/merge@10.0.4

## 11.0.3

### Patch Changes

- Updated dependencies [[`4db5750`](https://github.com/ardatan/graphql-tools/commit/4db575007172f9295e82c6d233ebd9c5dae9d6b4)]:
  - @graphql-tools/utils@13.1.0
  - @graphql-tools/merge@10.0.3

## 11.0.2

### Patch Changes

- Updated dependencies [[`34b740b`](https://github.com/ardatan/graphql-tools/commit/34b740ba11ef58458fd077b12953d9de81221b11)]:
  - @graphql-tools/utils@13.0.2
  - @graphql-tools/merge@10.0.2

## 11.0.1

### Patch Changes

- Updated dependencies [[`15efe55`](https://github.com/ardatan/graphql-tools/commit/15efe550f6b8d5c2073dc4ef812031397ddf3506)]:
  - @graphql-tools/utils@13.0.1
  - @graphql-tools/merge@10.0.1

## 11.0.0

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
    - Updated dependency [`graphql@^16.0.0 || ^17.0.0` ↗︎](https://www.npmjs.com/package/graphql/v/16.0.0) (from `^14.0.0 || ^15.0.0 || ^16.0.0 || ^17.0.0`, in `peerDependencies`)
- Updated dependencies [[`1d70c62`](https://github.com/ardatan/graphql-tools/commit/1d70c6262952b14d774b3871eee91c450baf89a8), [`1d70c62`](https://github.com/ardatan/graphql-tools/commit/1d70c6262952b14d774b3871eee91c450baf89a8), [`1d70c62`](https://github.com/ardatan/graphql-tools/commit/1d70c6262952b14d774b3871eee91c450baf89a8)]:
  - @graphql-tools/merge@10.0.0
  - @graphql-tools/utils@13.0.0

## 10.1.5

### Patch Changes

- [#8445](https://github.com/ardatan/graphql-tools/pull/8445) [`82457d1`](https://github.com/ardatan/graphql-tools/commit/82457d1f5ba4b4fa7ec475e9cc3713a0b2b139e8) Thanks [@ardatan](https://github.com/ardatan)! - dependencies updates:
    - Updated dependency [`@graphql-tools/merge@^9.2.7` ↗︎](https://www.npmjs.com/package/@graphql-tools/merge/v/9.2.7) (from `^9.2.6`, in `dependencies`)
    - Updated dependency [`@graphql-tools/utils@^12.0.4` ↗︎](https://www.npmjs.com/package/@graphql-tools/utils/v/12.0.4) (from `^12.0.3`, in `dependencies`)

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
- Updated dependencies [[`82457d1`](https://github.com/ardatan/graphql-tools/commit/82457d1f5ba4b4fa7ec475e9cc3713a0b2b139e8), [`98673c3`](https://github.com/ardatan/graphql-tools/commit/98673c3531ce0a1b5f5f89e99b3554da5581418d), [`a75d725`](https://github.com/ardatan/graphql-tools/commit/a75d72530f07f6162b45a5627964188cac4cea8b), [`82457d1`](https://github.com/ardatan/graphql-tools/commit/82457d1f5ba4b4fa7ec475e9cc3713a0b2b139e8)]:
  - @graphql-tools/merge@9.2.8
  - @graphql-tools/utils@12.1.0

## 10.1.4

### Patch Changes

- Updated dependencies [[`fd95dc9`](https://github.com/ardatan/graphql-tools/commit/fd95dc9c2211ab91d142d58044a80b5f40835b70)]:
  - @graphql-tools/utils@12.0.4
  - @graphql-tools/merge@9.2.7

## 10.1.3

### Patch Changes

- Updated dependencies [[`19f5b33`](https://github.com/ardatan/graphql-tools/commit/19f5b3373fd7ace0688d19950fc529ce8347952a)]:
  - @graphql-tools/utils@12.0.3
  - @graphql-tools/merge@9.2.6

## 10.1.2

### Patch Changes

- Updated dependencies [[`b1fbba2`](https://github.com/ardatan/graphql-tools/commit/b1fbba2c52ce6b6d6f0aa92b927654d3eeaa0a8d), [`20d36a5`](https://github.com/ardatan/graphql-tools/commit/20d36a5c6eb8fd5524420988e01a48618c450d70)]:
  - @graphql-tools/utils@12.0.2
  - @graphql-tools/merge@9.2.5

## 10.1.1

### Patch Changes

- Updated dependencies [[`2262087`](https://github.com/ardatan/graphql-tools/commit/22620878132a2ad3f2bc50e88906a902f9b913a4), [`5523c4b`](https://github.com/ardatan/graphql-tools/commit/5523c4b7a98bd4f3168008183fb0e9503c92f2f1), [`60db079`](https://github.com/ardatan/graphql-tools/commit/60db079ef847a3a6cfad6053fee2c8f4021b43aa), [`57e316d`](https://github.com/ardatan/graphql-tools/commit/57e316d1ee21668761d6b8ad7692e494db8ffab4), [`1c1c5a0`](https://github.com/ardatan/graphql-tools/commit/1c1c5a02931d3e444401beef6d6765054d29369d), [`1c1c5a0`](https://github.com/ardatan/graphql-tools/commit/1c1c5a02931d3e444401beef6d6765054d29369d), [`0b9529f`](https://github.com/ardatan/graphql-tools/commit/0b9529f1988fd36186a7c106a6efe0356f1b7f2e)]:
  - @graphql-tools/merge@9.2.4
  - @graphql-tools/utils@12.0.1

## 10.1.0

### Minor Changes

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

### Patch Changes

- Updated dependencies
  [[`2273c21`](https://github.com/ardatan/graphql-tools/commit/2273c21960fa12b59f7793c01ee024b1cef002e6),
  [`7fe0319`](https://github.com/ardatan/graphql-tools/commit/7fe031971b7eccf8c5cfdef4a924fc681c7c6561)]:
  - @graphql-tools/utils@12.0.0
  - @graphql-tools/merge@9.2.3

## 10.0.38

### Patch Changes

- Updated dependencies
  [[`e90719b`](https://github.com/ardatan/graphql-tools/commit/e90719baf08bf1aa7b372759dd197ac27e71dc64)]:
  - @graphql-tools/utils@11.2.2
  - @graphql-tools/merge@9.2.2

## 10.0.37

### Patch Changes

- Updated dependencies
  [[`615c1a2`](https://github.com/ardatan/graphql-tools/commit/615c1a27f2a379eac74127815effc8e062bdc47c)]:
  - @graphql-tools/utils@11.2.1
  - @graphql-tools/merge@9.2.1

## 10.0.36

### Patch Changes

- Updated dependencies
  [[`79f1998`](https://github.com/ardatan/graphql-tools/commit/79f19988693716d7a80209194510730e3d28e1d8)]:
  - @graphql-tools/merge@9.2.0

## 10.0.35

### Patch Changes

- Updated dependencies
  [[`2609c94`](https://github.com/ardatan/graphql-tools/commit/2609c94954bff598f0d38aac629a2ec955adbc44)]:
  - @graphql-tools/utils@11.2.0
  - @graphql-tools/merge@9.1.11

## 10.0.34

### Patch Changes

- Updated dependencies
  [[`981d461`](https://github.com/ardatan/graphql-tools/commit/981d4618e16c2697a19c96b55d5f84186079f63d)]:
  - @graphql-tools/utils@11.1.1
  - @graphql-tools/merge@9.1.10

## 10.0.33

### Patch Changes

- Updated dependencies
  [[`a4b7dce`](https://github.com/ardatan/graphql-tools/commit/a4b7dceaeec9561bf77b8a0804774b604b97b060)]:
  - @graphql-tools/utils@11.1.0
  - @graphql-tools/merge@9.1.9

## 10.0.32

### Patch Changes

- Updated dependencies
  [[`ae36a0e`](https://github.com/ardatan/graphql-tools/commit/ae36a0ebc2464665d5be13d167485bf173d96313)]:
  - @graphql-tools/utils@11.0.1
  - @graphql-tools/merge@9.1.8

## 10.0.31

### Patch Changes

- Updated dependencies
  [[`6f3776c`](https://github.com/ardatan/graphql-tools/commit/6f3776c06e80aa6b793be9742e9b2453f8746276)]:
  - @graphql-tools/utils@11.0.0
  - @graphql-tools/merge@9.1.7

## 10.0.30

### Patch Changes

- Updated dependencies
  [[`2118a80`](https://github.com/ardatan/graphql-tools/commit/2118a80e2658076745ef314fc10e2030d7148394)]:
  - @graphql-tools/utils@10.11.0
  - @graphql-tools/merge@9.1.6

## 10.0.29

### Patch Changes

- Updated dependencies
  [[`2fe123a`](https://github.com/ardatan/graphql-tools/commit/2fe123aedaa9f996cd30bbffa43dcba864c13bc9)]:
  - @graphql-tools/utils@10.10.3
  - @graphql-tools/merge@9.1.5

## 10.0.28

### Patch Changes

- Updated dependencies
  [[`dddc5f6`](https://github.com/ardatan/graphql-tools/commit/dddc5f6cc5fa3208dc14a850e25a183b797a5f71)]:
  - @graphql-tools/utils@10.10.2
  - @graphql-tools/merge@9.1.4

## 10.0.27

### Patch Changes

- Updated dependencies
  [[`fbb58b5`](https://github.com/ardatan/graphql-tools/commit/fbb58b51c4993ba9680ce6c2ef7203ab3a142713)]:
  - @graphql-tools/utils@10.10.1
  - @graphql-tools/merge@9.1.3

## 10.0.26

### Patch Changes

- Updated dependencies
  [[`fd105f4`](https://github.com/ardatan/graphql-tools/commit/fd105f4e3a81a32050b5a104d1040ffbb86c6ff5),
  [`fded91e`](https://github.com/ardatan/graphql-tools/commit/fded91e34c19cabdcca1bc49146fda1b8fd5661c),
  [`3b99a9b`](https://github.com/ardatan/graphql-tools/commit/3b99a9b6c6f190b2108dc6571bb64a7c3319edd6)]:
  - @graphql-tools/utils@10.10.0
  - @graphql-tools/merge@9.1.2

## 10.0.25

### Patch Changes

- Updated dependencies
  [[`984d542`](https://github.com/ardatan/graphql-tools/commit/984d542b95cbe717b8853f6922218a1edbc59122),
  [`984d542`](https://github.com/ardatan/graphql-tools/commit/984d542b95cbe717b8853f6922218a1edbc59122),
  [`32d0457`](https://github.com/ardatan/graphql-tools/commit/32d0457f3fae53b408bd8de459bf4541fcc14a23)]:
  - @graphql-tools/merge@9.1.1
  - @graphql-tools/utils@10.9.1

## 10.0.24

### Patch Changes

- Updated dependencies
  [[`e5f98c2`](https://github.com/ardatan/graphql-tools/commit/e5f98c231ba2ba8a317539bac761f4f26e8b56b2),
  [`3c21496`](https://github.com/ardatan/graphql-tools/commit/3c214963309373641433d62230c5fffeaa2c61eb),
  [`e5f98c2`](https://github.com/ardatan/graphql-tools/commit/e5f98c231ba2ba8a317539bac761f4f26e8b56b2),
  [`22af985`](https://github.com/ardatan/graphql-tools/commit/22af98581e983079ec7e53677b905d3d03117524),
  [`53db005`](https://github.com/ardatan/graphql-tools/commit/53db00540c2549748afdeeb65bb45a6c45ce57d3)]:
  - @graphql-tools/merge@9.1.0
  - @graphql-tools/utils@10.9.0

## 10.0.23

### Patch Changes

- Updated dependencies
  [[`d123e26`](https://github.com/ardatan/graphql-tools/commit/d123e26b30b4febbbe1780bd32773b60e614dbf0)]:
  - @graphql-tools/utils@10.8.6
  - @graphql-tools/merge@9.0.24

## 10.0.22

### Patch Changes

- Updated dependencies
  [[`4899c62`](https://github.com/ardatan/graphql-tools/commit/4899c62ee4365c518df7f8cd2a897c6132f09f45),
  [`90a717e`](https://github.com/ardatan/graphql-tools/commit/90a717e35a7e4e51da4fe747cb73544f24698fb7),
  [`26518de`](https://github.com/ardatan/graphql-tools/commit/26518debfcb668e8feb5fb146271a13da92b778a)]:
  - @graphql-tools/merge@9.0.23
  - @graphql-tools/utils@10.8.5

## 10.0.21

### Patch Changes

- Updated dependencies
  [[`155944b`](https://github.com/ardatan/graphql-tools/commit/155944b11e7ff1d8816ba3e9a4e4aa035c81f645)]:
  - @graphql-tools/utils@10.8.4
  - @graphql-tools/merge@9.0.22

## 10.0.20

### Patch Changes

- Updated dependencies
  [[`4a2eb14`](https://github.com/ardatan/graphql-tools/commit/4a2eb14d0e3394d3dfbb3d83856500c5fb548285)]:
  - @graphql-tools/utils@10.8.3
  - @graphql-tools/merge@9.0.21

## 10.0.19

### Patch Changes

- Updated dependencies
  [[`3547bba`](https://github.com/ardatan/graphql-tools/commit/3547bbadd3ad4fa01a950fd685345f7c9c934e2f)]:
  - @graphql-tools/utils@10.8.2
  - @graphql-tools/merge@9.0.20

## 10.0.18

### Patch Changes

- Updated dependencies
  [[`651a5dc`](https://github.com/ardatan/graphql-tools/commit/651a5dccb466b04f7fd16561cd264acd306e0711)]:
  - @graphql-tools/utils@10.8.1
  - @graphql-tools/merge@9.0.19

## 10.0.17

### Patch Changes

- [#6921](https://github.com/ardatan/graphql-tools/pull/6921)
  [`357b2ee`](https://github.com/ardatan/graphql-tools/commit/357b2ee6eef5e1f3b2b067728e9b167b1c2f82e5)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Removed dependency
    [`value-or-promise@^1.0.12` ↗︎](https://www.npmjs.com/package/value-or-promise/v/1.0.12) (from
    `dependencies`)
- Updated dependencies
  [[`0a3e193`](https://github.com/ardatan/graphql-tools/commit/0a3e193e1ed70bd744375bfb4a10e515ecf59019),
  [`357b2ee`](https://github.com/ardatan/graphql-tools/commit/357b2ee6eef5e1f3b2b067728e9b167b1c2f82e5)]:
  - @graphql-tools/utils@10.8.0
  - @graphql-tools/merge@9.0.18

## 10.0.16

### Patch Changes

- Updated dependencies
  [[`53bb601`](https://github.com/ardatan/graphql-tools/commit/53bb60104782738f51a2c2de42d6da7aba191537),
  [`53bb601`](https://github.com/ardatan/graphql-tools/commit/53bb60104782738f51a2c2de42d6da7aba191537)]:
  - @graphql-tools/utils@10.7.2
  - @graphql-tools/merge@9.0.17

## 10.0.15

### Patch Changes

- Updated dependencies
  [[`4912f19`](https://github.com/ardatan/graphql-tools/commit/4912f19b290a06c603b00e268d49abebddc3fd6d)]:
  - @graphql-tools/utils@10.7.1
  - @graphql-tools/merge@9.0.16

## 10.0.14

### Patch Changes

- Updated dependencies
  [[`2c70d27`](https://github.com/ardatan/graphql-tools/commit/2c70d276c510be18f7ce9e966c4653ff3c9b2641)]:
  - @graphql-tools/utils@10.7.0
  - @graphql-tools/merge@9.0.15

## 10.0.13

### Patch Changes

- Updated dependencies
  [[`6a8123b`](https://github.com/ardatan/graphql-tools/commit/6a8123be34d3270e4e6a628c7b4ef35fa66f52a1)]:
  - @graphql-tools/utils@10.6.4
  - @graphql-tools/merge@9.0.14

## 10.0.12

### Patch Changes

- [`020b9e4`](https://github.com/ardatan/graphql-tools/commit/020b9e47b51f9847bf915de5faefe09dc04d9612)
  Thanks [@ardatan](https://github.com/ardatan)! - \`AbortSignal\` in \`GraphQLResolveInfo\`, and
  \`AbortSignal\` in \`ExecutionRequest\`

- Updated dependencies
  [[`020b9e4`](https://github.com/ardatan/graphql-tools/commit/020b9e47b51f9847bf915de5faefe09dc04d9612)]:
  - @graphql-tools/utils@10.6.3
  - @graphql-tools/merge@9.0.13

## 10.0.11

### Patch Changes

- [#6662](https://github.com/ardatan/graphql-tools/pull/6662)
  [`696a0d5`](https://github.com/ardatan/graphql-tools/commit/696a0d5ac9232baebe730226fe9ea9d6e3b98679)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/merge@^9.0.11` ↗︎](https://www.npmjs.com/package/@graphql-tools/merge/v/9.0.11)
    (from `^9.0.10`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/utils@^10.6.1` ↗︎](https://www.npmjs.com/package/@graphql-tools/utils/v/10.6.1)
    (from `^10.6.0`, in `dependencies`)
- Updated dependencies
  [[`696a0d5`](https://github.com/ardatan/graphql-tools/commit/696a0d5ac9232baebe730226fe9ea9d6e3b98679),
  [`1b24656`](https://github.com/ardatan/graphql-tools/commit/1b24656d3d13274820e52bede56991b0c54e8060)]:
  - @graphql-tools/merge@9.0.12
  - @graphql-tools/utils@10.6.2

## 10.0.10

### Patch Changes

- Updated dependencies
  [[`1e02935`](https://github.com/ardatan/graphql-tools/commit/1e0293562961fb12b267235e5aa6d0e83d0e7d0f)]:
  - @graphql-tools/utils@10.6.1
  - @graphql-tools/merge@9.0.11

## 10.0.9

### Patch Changes

- Updated dependencies
  [[`414e404`](https://github.com/ardatan/graphql-tools/commit/414e404a06478ea8ddd1065bd765de14af0f6c43)]:
  - @graphql-tools/utils@10.6.0
  - @graphql-tools/merge@9.0.10

## 10.0.8

### Patch Changes

- Updated dependencies
  [[`dc5043b`](https://github.com/ardatan/graphql-tools/commit/dc5043bb7c9afaca907c242eb6bf65e8019d79c4)]:
  - @graphql-tools/utils@10.5.6
  - @graphql-tools/merge@9.0.9

## 10.0.7

### Patch Changes

- Updated dependencies
  [[`cf2ce5e`](https://github.com/ardatan/graphql-tools/commit/cf2ce5ed4773087cc324599f2812f4fb91398b21)]:
  - @graphql-tools/utils@10.5.5
  - @graphql-tools/merge@9.0.8

## 10.0.6

### Patch Changes

- [`0286437`](https://github.com/ardatan/graphql-tools/commit/02864374aa25c4b326673347d4f683ce30af3703)
  Thanks [@ardatan](https://github.com/ardatan)! - Improve directive extraction

- Updated dependencies
  [[`0286437`](https://github.com/ardatan/graphql-tools/commit/02864374aa25c4b326673347d4f683ce30af3703)]:
  - @graphql-tools/merge@9.0.6
  - @graphql-tools/utils@10.5.4

## 10.0.5

### Patch Changes

- [`b8bf584`](https://github.com/ardatan/graphql-tools/commit/b8bf584fde87d3064c204d8ac2f9da5b869249c0)
  Thanks [@ardatan](https://github.com/ardatan)! - Introduce \`getDirectiveExtensions\` and refactor
  directive handling in the extensions

- Updated dependencies
  [[`b8bf584`](https://github.com/ardatan/graphql-tools/commit/b8bf584fde87d3064c204d8ac2f9da5b869249c0)]:
  - @graphql-tools/utils@10.4.0
  - @graphql-tools/merge@9.0.5

## 10.0.4

### Patch Changes

- [#6194](https://github.com/ardatan/graphql-tools/pull/6194)
  [`7368829`](https://github.com/ardatan/graphql-tools/commit/73688291af0c8cb2fe550fe8c74fd8af84cb360f)
  Thanks [@ardatan](https://github.com/ardatan)! - Handle interface objects in a different way

- Updated dependencies
  [[`7368829`](https://github.com/ardatan/graphql-tools/commit/73688291af0c8cb2fe550fe8c74fd8af84cb360f),
  [`e10c13a`](https://github.com/ardatan/graphql-tools/commit/e10c13a60e344b9217dc77a7cac50ec447feda7e)]:
  - @graphql-tools/utils@10.2.1

## 10.0.3

### Patch Changes

- [#5913](https://github.com/ardatan/graphql-tools/pull/5913)
  [`83c0af0`](https://github.com/ardatan/graphql-tools/commit/83c0af0713ff2ce55ccfb97a1810ecfecfeab703)
  Thanks [@enisdenjo](https://github.com/enisdenjo)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/utils@^10.0.13` ↗︎](https://www.npmjs.com/package/@graphql-tools/utils/v/10.0.13)
    (from `^10.0.10`, in `dependencies`)
- Updated dependencies
  [[`83c0af0`](https://github.com/ardatan/graphql-tools/commit/83c0af0713ff2ce55ccfb97a1810ecfecfeab703)]:
  - @graphql-tools/merge@9.0.3

## 10.0.2

### Patch Changes

- [`a570a601`](https://github.com/ardatan/graphql-tools/commit/a570a601d91456ca81e3a26a5e3cb339edd11a62)
  Thanks [@ardatan](https://github.com/ardatan)! - Add respectArrays flag to extensions merging

- Updated dependencies
  [[`a570a601`](https://github.com/ardatan/graphql-tools/commit/a570a601d91456ca81e3a26a5e3cb339edd11a62)]:
  - @graphql-tools/merge@9.0.1
  - @graphql-tools/utils@10.0.10

## 10.0.1

### Patch Changes

- [`e1fb8bb8`](https://github.com/ardatan/graphql-tools/commit/e1fb8bb85b2c075ca37d510d5ffd56031d8898da)
  Thanks [@ardatan](https://github.com/ardatan)! - Merge directives in the extensions

- Updated dependencies
  [[`e1fb8bb8`](https://github.com/ardatan/graphql-tools/commit/e1fb8bb85b2c075ca37d510d5ffd56031d8898da)]:
  - @graphql-tools/utils@10.0.9

## 10.0.0

### Major Changes

- [#5274](https://github.com/ardatan/graphql-tools/pull/5274)
  [`944a68e8`](https://github.com/ardatan/graphql-tools/commit/944a68e8becf9c86b4c97fd17c372d98a285b955)
  Thanks [@ardatan](https://github.com/ardatan)! - Drop Node 14 support. Require Node.js `>= 16`

### Patch Changes

- Updated dependencies
  [[`944a68e8`](https://github.com/ardatan/graphql-tools/commit/944a68e8becf9c86b4c97fd17c372d98a285b955),
  [`944a68e8`](https://github.com/ardatan/graphql-tools/commit/944a68e8becf9c86b4c97fd17c372d98a285b955)]:
  - @graphql-tools/merge@9.0.0
  - @graphql-tools/utils@10.0.0

## 9.0.19

### Patch Changes

- [#5202](https://github.com/ardatan/graphql-tools/pull/5202)
  [`05c97eb8`](https://github.com/ardatan/graphql-tools/commit/05c97eb888cd4b1ffbd9adb32722cd5b609292a0)
  Thanks [@ardatan](https://github.com/ardatan)! - dependencies updates:
  - Updated dependency
    [`value-or-promise@^1.0.12` ↗︎](https://www.npmjs.com/package/value-or-promise/v/1.0.12) (from
    `1.0.12`, in `dependencies`)

## 9.0.18

### Patch Changes

- [`1c95368a`](https://github.com/ardatan/graphql-tools/commit/1c95368aea868be537d956ba5e994cde58dfee41)
  Thanks [@ardatan](https://github.com/ardatan)! - Use ranged versions for dependencies

- Updated dependencies
  [[`1c95368a`](https://github.com/ardatan/graphql-tools/commit/1c95368aea868be537d956ba5e994cde58dfee41)]:
  - @graphql-tools/merge@8.4.1

## 9.0.17

### Patch Changes

- Updated dependencies
  [[`04e3ecb9`](https://github.com/ardatan/graphql-tools/commit/04e3ecb9c377834984ab0a272add29a1709e305d)]:
  - @graphql-tools/merge@8.4.0

## 9.0.16

### Patch Changes

- Updated dependencies
  [[`b5c8f640`](https://github.com/ardatan/graphql-tools/commit/b5c8f6407b74466ed0d2989000458cb59239e9af)]:
  - @graphql-tools/utils@9.2.1
  - @graphql-tools/merge@8.3.18

## 9.0.15

### Patch Changes

- Updated dependencies
  [[`a94217e9`](https://github.com/ardatan/graphql-tools/commit/a94217e920c5d6237471ab6ad4d96cf230984177),
  [`62d074be`](https://github.com/ardatan/graphql-tools/commit/62d074be48779b1e096e056ca1233822c421dc99)]:
  - @graphql-tools/utils@9.2.0
  - @graphql-tools/merge@8.3.17

## 9.0.14

### Patch Changes

- Updated dependencies
  [[`8555c5c5`](https://github.com/ardatan/graphql-tools/commit/8555c5c57094e14b6ed1380c6572e0681444496b)]:
  - @graphql-tools/merge@8.3.16

## 9.0.13

### Patch Changes

- [#4943](https://github.com/ardatan/graphql-tools/pull/4943)
  [`a4d36fcc`](https://github.com/ardatan/graphql-tools/commit/a4d36fccce6113843a55b77c96328727f4c748bc)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`value-or-promise@1.0.12` ↗︎](https://www.npmjs.com/package/value-or-promise/v/1.0.12) (from
    `1.0.11`, in `dependencies`)
- Updated dependencies
  [[`e3ec35ed`](https://github.com/ardatan/graphql-tools/commit/e3ec35ed27d4a329739c8da6be06ce74c8f25591)]:
  - @graphql-tools/utils@9.1.4
  - @graphql-tools/merge@8.3.15

## 9.0.12

### Patch Changes

- Updated dependencies
  [[`904fe770`](https://github.com/ardatan/graphql-tools/commit/904fe770a355ee3d79464c3bbf0375d2dcd64759)]:
  - @graphql-tools/utils@9.1.3
  - @graphql-tools/merge@8.3.14

## 9.0.11

### Patch Changes

- Updated dependencies
  [[`13c24883`](https://github.com/ardatan/graphql-tools/commit/13c24883004d5330f7402cb20566e37535c5729b)]:
  - @graphql-tools/utils@9.1.2
  - @graphql-tools/merge@8.3.13

## 9.0.10

### Patch Changes

- Updated dependencies
  [[`7411a5e7`](https://github.com/ardatan/graphql-tools/commit/7411a5e71a8138d9ccfe907b1fb01e62fcbb0cdb)]:
  - @graphql-tools/utils@9.1.1
  - @graphql-tools/merge@8.3.12

## 9.0.9

### Patch Changes

- Updated dependencies
  [[`c0639dd0`](https://github.com/ardatan/graphql-tools/commit/c0639dd0065db1b5bcedaabf58b11945714bab8d)]:
  - @graphql-tools/utils@9.1.0
  - @graphql-tools/merge@8.3.11

## 9.0.8

### Patch Changes

- Updated dependencies
  [[`d83b1960`](https://github.com/ardatan/graphql-tools/commit/d83b19605be71481ccf8effd80d5254423ea811a)]:
  - @graphql-tools/utils@9.0.1
  - @graphql-tools/merge@8.3.10

## 9.0.7

### Patch Changes

- Updated dependencies
  [[`80836fa7`](https://github.com/ardatan/graphql-tools/commit/80836fa78af3c6e61c61fe4d3bc52831b2c58931),
  [`8f6d3efc`](https://github.com/ardatan/graphql-tools/commit/8f6d3efc92b25236f5a3a761ea7ba2f0a7c7f550),
  [`80836fa7`](https://github.com/ardatan/graphql-tools/commit/80836fa78af3c6e61c61fe4d3bc52831b2c58931),
  [`80836fa7`](https://github.com/ardatan/graphql-tools/commit/80836fa78af3c6e61c61fe4d3bc52831b2c58931),
  [`80836fa7`](https://github.com/ardatan/graphql-tools/commit/80836fa78af3c6e61c61fe4d3bc52831b2c58931)]:
  - @graphql-tools/utils@9.0.0
  - @graphql-tools/merge@8.3.9

## 9.0.6

### Patch Changes

- Updated dependencies
  [[`f7daf777`](https://github.com/ardatan/graphql-tools/commit/f7daf7777cc214801886e4a45c0389bc5837d175)]:
  - @graphql-tools/utils@8.13.1
  - @graphql-tools/merge@8.3.8

## 9.0.5

### Patch Changes

- Updated dependencies
  [[`df5848b8`](https://github.com/ardatan/graphql-tools/commit/df5848b85102827f004f23aded7cf802cdcde00f),
  [`df5848b8`](https://github.com/ardatan/graphql-tools/commit/df5848b85102827f004f23aded7cf802cdcde00f),
  [`df5848b8`](https://github.com/ardatan/graphql-tools/commit/df5848b85102827f004f23aded7cf802cdcde00f)]:
  - @graphql-tools/utils@8.13.0
  - @graphql-tools/merge@8.3.7

## 9.0.4

### Patch Changes

- Updated dependencies
  [[`43c736bd`](https://github.com/ardatan/graphql-tools/commit/43c736bd1865c00898966a7ed14060496c9e6a0c)]:
  - @graphql-tools/utils@8.12.0
  - @graphql-tools/merge@8.3.6

## 9.0.3

### Patch Changes

- Updated dependencies
  [[`71cb4fae`](https://github.com/ardatan/graphql-tools/commit/71cb4faeb0833a228520a7bc2beed8ac7274443f),
  [`403ed450`](https://github.com/ardatan/graphql-tools/commit/403ed4507eff7cd509f410f7542a702da72e1a9a)]:
  - @graphql-tools/utils@8.11.0
  - @graphql-tools/merge@8.3.5

## 9.0.2

### Patch Changes

- Updated dependencies
  [[`4fe3d9c0`](https://github.com/ardatan/graphql-tools/commit/4fe3d9c037e9c138bd8a9b04b3977d74eba32c97)]:
  - @graphql-tools/utils@8.10.1
  - @graphql-tools/merge@8.3.4

## 9.0.1

### Patch Changes

- [#4643](https://github.com/ardatan/graphql-tools/pull/4643)
  [`2609d71f`](https://github.com/ardatan/graphql-tools/commit/2609d71f7c3a0ef2b381c51d9ce60b0de49f9b27)
  Thanks [@ardatan](https://github.com/ardatan)! - Revert the breaking change introduced in
  `@graphql-tools/merge`

- Updated dependencies
  [[`2609d71f`](https://github.com/ardatan/graphql-tools/commit/2609d71f7c3a0ef2b381c51d9ce60b0de49f9b27)]:
  - @graphql-tools/utils@8.10.0
  - @graphql-tools/merge@8.3.3

## 9.0.0

### Major Changes

- [#4463](https://github.com/ardatan/graphql-tools/pull/4463)
  [`8cc8721f`](https://github.com/ardatan/graphql-tools/commit/8cc8721fbbff3c978fd67d162df833d6973c1860)
  Thanks [@ardatan](https://github.com/ardatan)! - Thanks @mattkrick and @borisno2!

  ## Breaking changes

  `addResolversToSchema`;

  If you are using the legacy parameters like below, you should update them to the new usage. Other
  than that, there is no functional change;

  ```ts
  // From
  addResolversToSchema(schema, resolvers, resolverValidationOptions)

  // To
  addResolversToSchema({
    schema,
    resolvers,
    resolverValidationOptions
  })
  ```

  `mergeSchemas`;

  The provided `resolver` overrides the resolvers in the `schema` with the same name;

  The `hello` resolver in the `schema` would be overridden by the `hello` resolver in the
  `resolvers`. Before it was opposite which is not expected.

  ```ts
  const schema = makeExecutableSchema({
    typeDefs: `
      type Query {
        hello: String
      }
    `,
    resolvers: {
      Query: {
        hello: () => 'Hello world!'
      }
    }
  })

  mergeSchemas({
    schemas: [schema],
    resolvers: {
      Query: {
        hello: () => 'New hello world'
      }
    }
  })
  ```

  `makeExecutableSchema` no longer takes `parseOptions` and you can pass those options directly;

  ```ts
  makeExecutableSchema({
    typeDefs: ``,
    parseOptions: {
      assumeValid: true
    }
  })

  // After
  makeExecutableSchema({
    typeDefs: ``,
    assumeValid: true
  })
  ```

  `makeExecutableSchema` no longer does pruning and it doesn't take `pruningOptions` anymore. You
  can use `pruneSchema` from `@graphql-tools/utils` if you need.

  `extractExtensionsFromSchema` moved from `@graphql-tools/merge` to `@graphql-tools/schema`. And
  `travelSchemaPossibleExtensions` has been dropped in favor of `mapSchema`.

### Patch Changes

- [#4624](https://github.com/ardatan/graphql-tools/pull/4624)
  [`e3167edc`](https://github.com/ardatan/graphql-tools/commit/e3167edc98172fda88ce2306c10c7d4a23d91d67)
  Thanks [@n1ru4l](https://github.com/n1ru4l)! - Fix CommonJS TypeScript resolution with
  `moduleResolution` `node16` or `nodenext`

- Updated dependencies
  [[`e3167edc`](https://github.com/ardatan/graphql-tools/commit/e3167edc98172fda88ce2306c10c7d4a23d91d67)]:
  - @graphql-tools/merge@8.3.2
  - @graphql-tools/utils@8.9.1

## 8.5.1

### Patch Changes

- Updated dependencies [2a3b45e3]
  - @graphql-tools/utils@8.9.0
  - @graphql-tools/merge@8.3.1

## 8.5.0

### Minor Changes

- d76a299c: Support TypeScript module resolution.

### Patch Changes

- Updated dependencies [a0abbbcd]
- Updated dependencies [d76a299c]
  - @graphql-tools/utils@8.8.0
  - @graphql-tools/merge@8.3.0

## 8.4.0

### Minor Changes

- 4914970b: `mergeSchemas` was skipping `defaultFieldResolver` and `defaultMergedResolver` by
  default while extracting resolvers for each given schema to reduce the overhead. But this doesn't
  work properly if you mix wrapped schemas and local schemas. So new `includeDefaultMergedResolver`
  flag is introduced in `getResolversFromSchema` to put default "proxy" resolvers in the extracted
  resolver map for `mergeSchemas`.

  This fixes an issue with alias issue, so nested aliased fields weren't resolved properly because
  of the missing `defaultMergedResolver` in the final merged schema which should come from the
  wrapped schema.

### Patch Changes

- Updated dependencies [4914970b]
  - @graphql-tools/utils@8.7.0
  - @graphql-tools/merge@8.2.15

## 8.3.14

### Patch Changes

- 041c5ba1: Use caret range for the tslib dependency
- Updated dependencies [041c5ba1]
  - @graphql-tools/merge@8.2.14
  - @graphql-tools/utils@8.6.13

## 8.3.13

### Patch Changes

- Updated dependencies [da7ad43b]
  - @graphql-tools/utils@8.6.12
  - @graphql-tools/merge@8.2.13

## 8.3.12

### Patch Changes

- Updated dependencies [c0762ee3]
  - @graphql-tools/utils@8.6.11
  - @graphql-tools/merge@8.2.12

## 8.3.11

### Patch Changes

- Updated dependencies [0fc510cb]
  - @graphql-tools/utils@8.6.10
  - @graphql-tools/merge@8.2.11

## 8.3.10

### Patch Changes

- Updated dependencies [31a33e2b]
  - @graphql-tools/utils@8.6.9
  - @graphql-tools/merge@8.2.10

## 8.3.9

### Patch Changes

- Updated dependencies [cb238877]
  - @graphql-tools/utils@8.6.8
  - @graphql-tools/merge@8.2.9

## 8.3.8

### Patch Changes

- Updated dependencies [0bbb1769]
  - @graphql-tools/utils@8.6.7
  - @graphql-tools/merge@8.2.8

## 8.3.7

### Patch Changes

- Updated dependencies [904c0847]
  - @graphql-tools/utils@8.6.6
  - @graphql-tools/merge@8.2.7

## 8.3.6

### Patch Changes

- 722abad7: Fix `addResolversToSchema` bug where type or field processing would be aborted
  prematurely.

  In previous versions, if `requireResolversToMatchSchema` was set to `ignore`, although no error
  would be thrown for an unexpected resolver type, type processing would still be aborted early.
  This fix changes the behavior to correctly continue resolver type processing with the next
  provided type.

  In previous versions, if a resolver field began with double underscores, it would correctly be
  used for legacy behavior to directly set a type property, but field processing would be aborted
  early. This fix changes the behavior to correctly continue type processing with the next field.

## 8.3.5

### Patch Changes

- Updated dependencies [be2c02d7]
  - @graphql-tools/utils@8.6.5
  - @graphql-tools/merge@8.2.6

## 8.3.4

### Patch Changes

- Updated dependencies [d36d530b]
  - @graphql-tools/utils@8.6.4
  - @graphql-tools/merge@8.2.5

## 8.3.3

### Patch Changes

- 0c0c6857: fix - align versions
- Updated dependencies [0c0c6857]
  - @graphql-tools/merge@8.2.4

## 8.3.2

### Patch Changes

- 18341363: feat(visitResult): ignore if field not present in visited object
- Updated dependencies [18341363]
  - @graphql-tools/merge@8.2.3
  - @graphql-tools/utils@8.6.2

## 8.3.1

### Patch Changes

- 4bfb3428: enhance: use ^ for tslib dependency
- Updated dependencies [4bfb3428]
  - @graphql-tools/merge@8.2.1
  - @graphql-tools/utils@8.5.1

## 8.3.0

### Minor Changes

- 149afddb: fix: getting ready for GraphQL v16

### Patch Changes

- Updated dependencies [149afddb]
  - @graphql-tools/merge@8.2.0
  - @graphql-tools/utils@8.4.0

## 8.2.0

### Minor Changes

- c5b0719c: feat: GraphQL v16 support

### Patch Changes

- Updated dependencies [c5b0719c]
- Updated dependencies [c5b0719c]
- Updated dependencies [c5b0719c]
- Updated dependencies [c5b0719c]
- Updated dependencies [c5b0719c]
  - @graphql-tools/utils@8.2.0
  - @graphql-tools/merge@8.1.0

## 8.1.2

### Patch Changes

- e50852e6: use version ranges instead of a fixed version for the graphql-tools package versions
- Updated dependencies [e50852e6]
  - @graphql-tools/merge@8.0.2

## 8.1.1

### Patch Changes

- Updated dependencies [2c807ddb]
  - @graphql-tools/utils@8.1.1
  - @graphql-tools/merge@8.0.1

## 8.1.0

### Minor Changes

- 67691b78: - `schemaExtensions` option has been added to `mergeSchemas`, `makeExecutableSchema` and
  `stitchSchemas` configurations

  Breaking Changes;
  - Move `mergeSchemas` and `MergeSchemasConfig` from `@graphql-tools/merge` to
    `@graphql-tools/schema` package to prevent circular dependency between them.
  - `mergeSchemasAsync` has been removed.
  - Move `NamedDefinitionNode`, `resetComments`, `collectComment`, `pushComment` and `printComment`
    from `@graphql-tools/merge` to `@graphql-tools/utils`.

### Patch Changes

- Updated dependencies [b9684631]
- Updated dependencies [a5fb77a4]
- Updated dependencies [9ede806a]
- Updated dependencies [67691b78]
  - @graphql-tools/utils@8.1.0
  - @graphql-tools/merge@8.0.0

## 8.0.3

### Patch Changes

- Updated dependencies [4992b472]
  - @graphql-tools/merge@7.0.0

## 8.0.2

### Patch Changes

- Updated dependencies [04830049]
  - @graphql-tools/utils@8.0.2
  - @graphql-tools/merge@6.2.17

## 8.0.1

### Patch Changes

- Updated dependencies [b823dbaf]
  - @graphql-tools/utils@8.0.1
  - @graphql-tools/merge@6.2.16

## 8.0.0

### Major Changes

- 7d3e3006: BREAKING CHANGE
  - Legacy Schema Directives and Directive Resolvers have been removed
  - - You can check the new method for both;
  - - - https://www.graphql-tools.com/docs/schema-directives
- 7d3e3006: BREAKING CHANGE
  - Remove `logger` and `addErrorLoggingToSchema`
  - - You can implement logging and debugging mechanism outside the resolvers using some kind of
      plugin system based library like [Envelop](https://www.envelop.dev/docs/core#uselogger)
- 7d3e3006: BREAKING CHANGE
  - Remove schema level resolvers feature and `addSchemaLevelResolver`
  - - You can wrap your resolvers by using
      [Resolvers Composition](https://www.graphql-tools.com/docs/resolvers-composition)
- 7d3e3006: BREAKING CHANGE
  - No longer exports `buildSchemaFromTypeDefinitions`, use `buildSchema` from `graphql-js` instead
  - Remove `allowUndefinedResolve` option in `makeExecutableSchema` because GraphQL Schema itself
    does this checking

### Patch Changes

- 7d3e3006: enhance(schema): use merge package to handle typeDefs and resolvers merging
- Updated dependencies [af9a78de]
- Updated dependencies [9c26b847]
- Updated dependencies [7d3e3006]
- Updated dependencies [7d3e3006]
- Updated dependencies [dae6dc7b]
- Updated dependencies [6877b913]
- Updated dependencies [c42e811d]
- Updated dependencies [7d3e3006]
- Updated dependencies [8c8d4fc0]
- Updated dependencies [7d3e3006]
- Updated dependencies [7d3e3006]
- Updated dependencies [74581cf3]
- Updated dependencies [c0ca3190]
- Updated dependencies [982c8f53]
- Updated dependencies [7d3e3006]
- Updated dependencies [a31f9593]
- Updated dependencies [7d3e3006]
  - @graphql-tools/utils@8.0.0
  - @graphql-tools/merge@6.2.15

## 7.1.5

### Patch Changes

- 22a9f3da: fix(deps): follow package conventions on when to pin

## 7.1.4

### Patch Changes

- 61da3e82: use value-or-promise to streamline working with sync values or async promises

## 7.1.3

### Patch Changes

- c8e26b8c: fix(schema): ignore resolvers if they are not in schema

## 7.1.2

### Patch Changes

- 21da6904: fix release
- Updated dependencies [21da6904]
  - @graphql-tools/utils@7.1.2

## 7.1.1

### Patch Changes

- b48a91b1: add ability to specify merge config within subschemas using directives
- Updated dependencies [b48a91b1]
  - @graphql-tools/utils@7.1.1

## 7.1.0

### Minor Changes

- 4f5a4efe: enhance(schema): add some options to improve schema creation performance

### Patch Changes

- 65ed780a: enhance(schema): do not visit resolvers if no validation is selected
- b79e3a6b: enhance(schema): do not visit abstract types if requireResolversForResolveType not
  present
- Updated dependencies [4f5a4efe]
  - @graphql-tools/utils@7.1.0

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

### Patch Changes

- Updated dependencies [be1a1575]
  - @graphql-tools/utils@7.0.0

## 6.2.4

### Patch Changes

- 533d6d53: Bump all packages to allow adjustments
- Updated dependencies [32c3c4f8]
- Updated dependencies [533d6d53]
  - @graphql-tools/utils@6.2.4
