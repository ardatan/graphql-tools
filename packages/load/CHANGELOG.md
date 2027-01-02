# @graphql-tools/load

## 9.1.7

### Patch Changes

- Updated dependencies [[`e48e4ba`](https://github.com/ardatan/graphql-tools/commit/e48e4baa77a7a02a954a46c5e3b3fb201a055534)]:
  - @graphql-tools/utils@13.2.5
  - @graphql-tools/schema@11.0.13

## 9.1.6

### Patch Changes

- Updated dependencies []:
  - @graphql-tools/schema@11.0.12

## 9.1.5

### Patch Changes

- Updated dependencies [[`6fe72ed`](https://github.com/ardatan/graphql-tools/commit/6fe72ed5bdfa751304ecaa7684ef400c78c15043)]:
  - @graphql-tools/utils@13.2.4
  - @graphql-tools/schema@11.0.11

## 9.1.4

### Patch Changes

- Updated dependencies [[`9a3f94f`](https://github.com/ardatan/graphql-tools/commit/9a3f94fa82c3a4cfddc4f7506bd5af6e3249670e)]:
  - @graphql-tools/utils@13.2.3
  - @graphql-tools/schema@11.0.10

## 9.1.3

### Patch Changes

- Updated dependencies [[`77d599f`](https://github.com/ardatan/graphql-tools/commit/77d599f3f9aea7de2f52eb574c6267d405dcfc24)]:
  - @graphql-tools/utils@13.2.2
  - @graphql-tools/schema@11.0.9

## 9.1.2

### Patch Changes

- [#8635](https://github.com/ardatan/graphql-tools/pull/8635) [`375eadf`](https://github.com/ardatan/graphql-tools/commit/375eadf4ee9592d4efe7d34d6cb19c7eb6f44ffc) Thanks [@ardatan](https://github.com/ardatan)! - dependencies updates:
    - Removed dependency [`p-limit@3.1.0` ↗︎](https://www.npmjs.com/package/p-limit/v/3.1.0) (from `dependencies`)

- [#8635](https://github.com/ardatan/graphql-tools/pull/8635) [`375eadf`](https://github.com/ardatan/graphql-tools/commit/375eadf4ee9592d4efe7d34d6cb19c7eb6f44ffc) Thanks [@ardatan](https://github.com/ardatan)! - Replace `p-limit` with a small inline concurrency limiter for source collection, and parse loaded sources synchronously since that step is CPU-bound.

## 9.1.1

### Patch Changes

- Updated dependencies [[`cc144f6`](https://github.com/ardatan/graphql-tools/commit/cc144f65952233e0e1a5fc8fba56fb79d585bc1d), [`03f8963`](https://github.com/ardatan/graphql-tools/commit/03f8963fe2e0db3c75c679c8cf75686577fce05e)]:
  - @graphql-tools/utils@13.2.1
  - @graphql-tools/schema@11.0.8

## 9.1.0

### Minor Changes

- [#8603](https://github.com/ardatan/graphql-tools/pull/8603) [`62ef681`](https://github.com/ardatan/graphql-tools/commit/62ef681c5445934e38984a1d8a64e6b56cd61f36) Thanks [@ardatan](https://github.com/ardatan)! - Custom loaders on `loadDocuments` / `loadDocumentsSync` / `loadSchema` can now return an array. Each item is added as its own source.
  
  A pointer such as `src/**/*.{ts,tsx}` calls the custom loader once. Returning a single combined document kept every operation on that one pointer. Returning an array was ignored, so the load failed with `Couldn't find any GraphQL type definitions`.
  
  ```js
  // custom-loader.js
  const { parse } = require('graphql');
  
  module.exports = function () {
    return [
      {
        document: parse(/* GraphQL */ `
          query Users {
            users {
              id
            }
          }
        `),
        location: 'users.graphql',
      },
      {
        document: parse(/* GraphQL */ `
          query Orders {
            orders {
              id
            }
          }
        `),
        location: 'orders.graphql',
      },
    ];
  };
  ```
  
  ```ts
  loadDocuments(
    {
      'src/**/*.{ts,tsx}': {
        loader: './custom-loader.js',
      },
    },
    { loaders: [] },
  );
  ```
  
  The result is two sources: `Users` at `users.graphql` and `Orders` at `orders.graphql`. A single `DocumentNode` or `{ document }` return value still becomes one source. An array of `DocumentNode`s uses the pointer as each item's location.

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

- [#8602](https://github.com/ardatan/graphql-tools/pull/8602) [`46039a0`](https://github.com/ardatan/graphql-tools/commit/46039a072775454ddcf31a2089d248ee744b54e7) Thanks [@ardatan](https://github.com/ardatan)! - `loadSchema` and `loadSchemaSync` already accept `sort: true`. That always runs GraphQL's `lexicographicSortSchema`, which reorders the type list and also reorders fields, arguments, and enum values.
  
  A schema that was written with a meaningful enum or field order cannot keep that order after load:
  
  ```graphql
  # loaded schema
  enum DayOfWeek {
    SUNDAY
    MONDAY
    TUESDAY
    WEDNESDAY
    THURSDAY
    FRIDAY
    SATURDAY
  }
  
  type Query {
    d: String
    z: String
    a: String
    day: DayOfWeek
  }
  
  type User {
    aa: String
    a: String
  }
  
  type A {
    s: String
    b: String
  }
  ```
  
  ```graphql
  # sort: true (current default)
  type A {
    b: String
    s: String
  }
  
  enum DayOfWeek {
    FRIDAY
    MONDAY
    SATURDAY
    SUNDAY
    THURSDAY
    TUESDAY
    WEDNESDAY
  }
  
  type Query {
    a: String
    d: String
    day: DayOfWeek
    z: String
  }
  
  type User {
    a: String
    aa: String
  }
  ```
  
  This release adds `sortMode` on `LoadSchemaOptions`.
  
  - `sort: true` with no `sortMode`, or `sortMode: 'lexicographic'`, keeps the current behavior.
  - `sort: true, sortMode: 'typesOnly'` sorts only the type list. Field and enum value order stay as they were loaded. If the same type is split across files, those members keep merge order instead of being sorted.
  - `sort: false` (or omitted) ignores `sortMode`.
  
  ```ts
  loadSchema('schema.graphql', {
    loaders: [new GraphQLFileLoader()],
    sort: true,
    sortMode: 'typesOnly',
  });
  ```
  
  ```graphql
  # sort: true, sortMode: 'typesOnly'
  type A {
    s: String
    b: String
  }
  
  enum DayOfWeek {
    SUNDAY
    MONDAY
    TUESDAY
    WEDNESDAY
    THURSDAY
    FRIDAY
    SATURDAY
  }
  
  type Query {
    d: String
    z: String
    a: String
    day: DayOfWeek
  }
  
  type User {
    aa: String
    a: String
  }
  ```

### Patch Changes

- [#8604](https://github.com/ardatan/graphql-tools/pull/8604) [`9df67b4`](https://github.com/ardatan/graphql-tools/commit/9df67b48920d63bafc4e66370154cf20ac5bcc19) Thanks [@ardatan](https://github.com/ardatan)! - `useCustomLoader` and `useCustomLoaderSync` now include the original load failure in the thrown error message.
  
  A missing, broken, or non-function custom loader used to throw only:
  
  ```
  Failed to load custom loader: ./codegen-loader.js
  ```
  
  The underlying `SyntaxError`, `Cannot find module`, or "did not export a function" was swallowed, so codegen and `loadDocuments` could not show why the file failed.
  
  ```js
  // broken-loader.js
  module.exports = function ( {
  ```
  
  ```ts
  await useCustomLoader('./broken-loader.js', cwd);
  ```
  
  ```
  Failed to load custom loader: ./broken-loader.js
  SyntaxError: Unexpected token '{'
  ```
  
  `getCustomLoaderByPath` still returns `null` when the file cannot be loaded.
- Updated dependencies [[`6da2904`](https://github.com/ardatan/graphql-tools/commit/6da2904047c9f50309f3c76ce1f5a93f7c846fd3), [`902d870`](https://github.com/ardatan/graphql-tools/commit/902d870a74c05f2ccc787b2eb5aa568f5c911b08), [`7770067`](https://github.com/ardatan/graphql-tools/commit/7770067cde22f437bf5d4f30f8cf88060a45efda), [`f956bfe`](https://github.com/ardatan/graphql-tools/commit/f956bfee7871fe0ae10b95cb5ca4132739dc08de)]:
  - @graphql-tools/utils@13.2.0
  - @graphql-tools/schema@11.0.7

## 9.0.6

### Patch Changes

- Updated dependencies [[`7fbc6e7`](https://github.com/ardatan/graphql-tools/commit/7fbc6e7fc4640985e97be21d17c1f6e025e7021f), [`fe44242`](https://github.com/ardatan/graphql-tools/commit/fe4424220057195c231867ba5523e9c3141064a9), [`5ceed9d`](https://github.com/ardatan/graphql-tools/commit/5ceed9d16fc776fb5a8ec7b5cf2d585f3a0b082e)]:
  - @graphql-tools/utils@13.1.3
  - @graphql-tools/schema@11.0.6

## 9.0.5

### Patch Changes

- Updated dependencies [[`501109b`](https://github.com/ardatan/graphql-tools/commit/501109b28b5b679a2f3d28a50cdaecc41624bee7)]:
  - @graphql-tools/utils@13.1.2
  - @graphql-tools/schema@11.0.5

## 9.0.4

### Patch Changes

- Updated dependencies [[`f87bdf4`](https://github.com/ardatan/graphql-tools/commit/f87bdf4545ad2ce7e59f5e18a852069c804e18b6)]:
  - @graphql-tools/utils@13.1.1
  - @graphql-tools/schema@11.0.4

## 9.0.3

### Patch Changes

- Updated dependencies [[`4db5750`](https://github.com/ardatan/graphql-tools/commit/4db575007172f9295e82c6d233ebd9c5dae9d6b4)]:
  - @graphql-tools/utils@13.1.0
  - @graphql-tools/schema@11.0.3

## 9.0.2

### Patch Changes

- Updated dependencies [[`34b740b`](https://github.com/ardatan/graphql-tools/commit/34b740ba11ef58458fd077b12953d9de81221b11)]:
  - @graphql-tools/utils@13.0.2
  - @graphql-tools/schema@11.0.2

## 9.0.1

### Patch Changes

- Updated dependencies [[`15efe55`](https://github.com/ardatan/graphql-tools/commit/15efe550f6b8d5c2073dc4ef812031397ddf3506)]:
  - @graphql-tools/utils@13.0.1
  - @graphql-tools/schema@11.0.1

## 9.0.0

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
  - @graphql-tools/schema@11.0.0
  - @graphql-tools/utils@13.0.0

## 8.1.21

### Patch Changes

- [#8445](https://github.com/ardatan/graphql-tools/pull/8445) [`82457d1`](https://github.com/ardatan/graphql-tools/commit/82457d1f5ba4b4fa7ec475e9cc3713a0b2b139e8) Thanks [@ardatan](https://github.com/ardatan)! - dependencies updates:
    - Updated dependency [`@graphql-tools/schema@^10.1.4` ↗︎](https://www.npmjs.com/package/@graphql-tools/schema/v/10.1.4) (from `^10.1.3`, in `dependencies`)
    - Updated dependency [`@graphql-tools/utils@^12.0.4` ↗︎](https://www.npmjs.com/package/@graphql-tools/utils/v/12.0.4) (from `^12.0.3`, in `dependencies`)
- Updated dependencies [[`82457d1`](https://github.com/ardatan/graphql-tools/commit/82457d1f5ba4b4fa7ec475e9cc3713a0b2b139e8), [`98673c3`](https://github.com/ardatan/graphql-tools/commit/98673c3531ce0a1b5f5f89e99b3554da5581418d), [`a75d725`](https://github.com/ardatan/graphql-tools/commit/a75d72530f07f6162b45a5627964188cac4cea8b), [`82457d1`](https://github.com/ardatan/graphql-tools/commit/82457d1f5ba4b4fa7ec475e9cc3713a0b2b139e8)]:
  - @graphql-tools/schema@10.1.5
  - @graphql-tools/utils@12.1.0

## 8.1.20

### Patch Changes

- Updated dependencies [[`fd95dc9`](https://github.com/ardatan/graphql-tools/commit/fd95dc9c2211ab91d142d58044a80b5f40835b70)]:
  - @graphql-tools/utils@12.0.4
  - @graphql-tools/schema@10.1.4

## 8.1.19

### Patch Changes

- Updated dependencies [[`19f5b33`](https://github.com/ardatan/graphql-tools/commit/19f5b3373fd7ace0688d19950fc529ce8347952a)]:
  - @graphql-tools/utils@12.0.3
  - @graphql-tools/schema@10.1.3

## 8.1.18

### Patch Changes

- Updated dependencies [[`b1fbba2`](https://github.com/ardatan/graphql-tools/commit/b1fbba2c52ce6b6d6f0aa92b927654d3eeaa0a8d), [`20d36a5`](https://github.com/ardatan/graphql-tools/commit/20d36a5c6eb8fd5524420988e01a48618c450d70)]:
  - @graphql-tools/utils@12.0.2
  - @graphql-tools/schema@10.1.2

## 8.1.17

### Patch Changes

- [#6660](https://github.com/ardatan/graphql-tools/pull/6660) [`12df2f5`](https://github.com/ardatan/graphql-tools/commit/12df2f5a5c51d508f0315e759e24ea1b7856c559) Thanks [@eirikur-nc](https://github.com/eirikur-nc)! - Load custom schema/document loaders with `import()` after `createRequire`, so ESM loader files and packages work with async `load` (including graphql-codegen). Closes [#6656](https://github.com/ardatan/graphql-tools/issues/6656).

- [#8370](https://github.com/ardatan/graphql-tools/pull/8370) [`1c1c5a0`](https://github.com/ardatan/graphql-tools/commit/1c1c5a02931d3e444401beef6d6765054d29369d) Thanks [@ardatan](https://github.com/ardatan)! - Always include "Failed to find any GraphQL type definitions" context when loaders error, even if there is only one error. Fixes [#7406](https://github.com/ardatan/graphql-tools/issues/7406).
- Updated dependencies [[`60db079`](https://github.com/ardatan/graphql-tools/commit/60db079ef847a3a6cfad6053fee2c8f4021b43aa), [`57e316d`](https://github.com/ardatan/graphql-tools/commit/57e316d1ee21668761d6b8ad7692e494db8ffab4), [`1c1c5a0`](https://github.com/ardatan/graphql-tools/commit/1c1c5a02931d3e444401beef6d6765054d29369d), [`1c1c5a0`](https://github.com/ardatan/graphql-tools/commit/1c1c5a02931d3e444401beef6d6765054d29369d), [`0b9529f`](https://github.com/ardatan/graphql-tools/commit/0b9529f1988fd36186a7c106a6efe0356f1b7f2e)]:
  - @graphql-tools/utils@12.0.1
  - @graphql-tools/schema@10.1.1

## 8.1.16

### Patch Changes

- Updated dependencies
  [[`2273c21`](https://github.com/ardatan/graphql-tools/commit/2273c21960fa12b59f7793c01ee024b1cef002e6)]:
  - @graphql-tools/schema@10.1.0
  - @graphql-tools/utils@12.0.0

## 8.1.15

### Patch Changes

- Updated dependencies
  [[`e90719b`](https://github.com/ardatan/graphql-tools/commit/e90719baf08bf1aa7b372759dd197ac27e71dc64)]:
  - @graphql-tools/utils@11.2.2
  - @graphql-tools/schema@10.0.38

## 8.1.14

### Patch Changes

- Updated dependencies
  [[`615c1a2`](https://github.com/ardatan/graphql-tools/commit/615c1a27f2a379eac74127815effc8e062bdc47c)]:
  - @graphql-tools/utils@11.2.1
  - @graphql-tools/schema@10.0.37

## 8.1.13

### Patch Changes

- Updated dependencies []:
  - @graphql-tools/schema@10.0.36

## 8.1.12

### Patch Changes

- Updated dependencies
  [[`2609c94`](https://github.com/ardatan/graphql-tools/commit/2609c94954bff598f0d38aac629a2ec955adbc44)]:
  - @graphql-tools/utils@11.2.0
  - @graphql-tools/schema@10.0.35

## 8.1.11

### Patch Changes

- Updated dependencies
  [[`981d461`](https://github.com/ardatan/graphql-tools/commit/981d4618e16c2697a19c96b55d5f84186079f63d)]:
  - @graphql-tools/utils@11.1.1
  - @graphql-tools/schema@10.0.34

## 8.1.10

### Patch Changes

- Updated dependencies
  [[`a4b7dce`](https://github.com/ardatan/graphql-tools/commit/a4b7dceaeec9561bf77b8a0804774b604b97b060)]:
  - @graphql-tools/utils@11.1.0
  - @graphql-tools/schema@10.0.33

## 8.1.9

### Patch Changes

- Updated dependencies
  [[`ae36a0e`](https://github.com/ardatan/graphql-tools/commit/ae36a0ebc2464665d5be13d167485bf173d96313)]:
  - @graphql-tools/utils@11.0.1
  - @graphql-tools/schema@10.0.32

## 8.1.8

### Patch Changes

- Updated dependencies
  [[`6f3776c`](https://github.com/ardatan/graphql-tools/commit/6f3776c06e80aa6b793be9742e9b2453f8746276)]:
  - @graphql-tools/utils@11.0.0
  - @graphql-tools/schema@10.0.31

## 8.1.7

### Patch Changes

- Updated dependencies
  [[`2118a80`](https://github.com/ardatan/graphql-tools/commit/2118a80e2658076745ef314fc10e2030d7148394)]:
  - @graphql-tools/utils@10.11.0
  - @graphql-tools/schema@10.0.30

## 8.1.6

### Patch Changes

- Updated dependencies
  [[`2fe123a`](https://github.com/ardatan/graphql-tools/commit/2fe123aedaa9f996cd30bbffa43dcba864c13bc9)]:
  - @graphql-tools/utils@10.10.3
  - @graphql-tools/schema@10.0.29

## 8.1.5

### Patch Changes

- Updated dependencies
  [[`dddc5f6`](https://github.com/ardatan/graphql-tools/commit/dddc5f6cc5fa3208dc14a850e25a183b797a5f71)]:
  - @graphql-tools/utils@10.10.2
  - @graphql-tools/schema@10.0.28

## 8.1.4

### Patch Changes

- Updated dependencies
  [[`fbb58b5`](https://github.com/ardatan/graphql-tools/commit/fbb58b51c4993ba9680ce6c2ef7203ab3a142713)]:
  - @graphql-tools/utils@10.10.1
  - @graphql-tools/schema@10.0.27

## 8.1.3

### Patch Changes

- Updated dependencies
  [[`fd105f4`](https://github.com/ardatan/graphql-tools/commit/fd105f4e3a81a32050b5a104d1040ffbb86c6ff5),
  [`fded91e`](https://github.com/ardatan/graphql-tools/commit/fded91e34c19cabdcca1bc49146fda1b8fd5661c),
  [`3b99a9b`](https://github.com/ardatan/graphql-tools/commit/3b99a9b6c6f190b2108dc6571bb64a7c3319edd6)]:
  - @graphql-tools/utils@10.10.0
  - @graphql-tools/schema@10.0.26

## 8.1.2

### Patch Changes

- Updated dependencies
  [[`32d0457`](https://github.com/ardatan/graphql-tools/commit/32d0457f3fae53b408bd8de459bf4541fcc14a23)]:
  - @graphql-tools/utils@10.9.1
  - @graphql-tools/schema@10.0.25

## 8.1.1

### Patch Changes

- Updated dependencies
  [[`22af985`](https://github.com/ardatan/graphql-tools/commit/22af98581e983079ec7e53677b905d3d03117524),
  [`53db005`](https://github.com/ardatan/graphql-tools/commit/53db00540c2549748afdeeb65bb45a6c45ce57d3)]:
  - @graphql-tools/utils@10.9.0
  - @graphql-tools/schema@10.0.24

## 8.1.0

### Minor Changes

- [#7093](https://github.com/ardatan/graphql-tools/pull/7093)
  [`4a33247`](https://github.com/ardatan/graphql-tools/commit/4a33247c159ebb0db27f0746a2b10c2b786ea8d5)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Throw NoTypeDefinitionsFound when cannot find
  files, instead of the standard Error

  This helps libraries such as GraphQL Code Generator to handle loading error cases more flexibly.

## 8.0.19

### Patch Changes

- Updated dependencies
  [[`d123e26`](https://github.com/ardatan/graphql-tools/commit/d123e26b30b4febbbe1780bd32773b60e614dbf0)]:
  - @graphql-tools/utils@10.8.6
  - @graphql-tools/schema@10.0.23

## 8.0.18

### Patch Changes

- Updated dependencies
  [[`90a717e`](https://github.com/ardatan/graphql-tools/commit/90a717e35a7e4e51da4fe747cb73544f24698fb7),
  [`26518de`](https://github.com/ardatan/graphql-tools/commit/26518debfcb668e8feb5fb146271a13da92b778a)]:
  - @graphql-tools/utils@10.8.5
  - @graphql-tools/schema@10.0.22

## 8.0.17

### Patch Changes

- Updated dependencies
  [[`155944b`](https://github.com/ardatan/graphql-tools/commit/155944b11e7ff1d8816ba3e9a4e4aa035c81f645)]:
  - @graphql-tools/utils@10.8.4
  - @graphql-tools/schema@10.0.21

## 8.0.16

### Patch Changes

- Updated dependencies
  [[`4a2eb14`](https://github.com/ardatan/graphql-tools/commit/4a2eb14d0e3394d3dfbb3d83856500c5fb548285)]:
  - @graphql-tools/utils@10.8.3
  - @graphql-tools/schema@10.0.20

## 8.0.15

### Patch Changes

- Updated dependencies
  [[`3547bba`](https://github.com/ardatan/graphql-tools/commit/3547bbadd3ad4fa01a950fd685345f7c9c934e2f)]:
  - @graphql-tools/utils@10.8.2
  - @graphql-tools/schema@10.0.19

## 8.0.14

### Patch Changes

- Updated dependencies
  [[`651a5dc`](https://github.com/ardatan/graphql-tools/commit/651a5dccb466b04f7fd16561cd264acd306e0711)]:
  - @graphql-tools/utils@10.8.1
  - @graphql-tools/schema@10.0.18

## 8.0.13

### Patch Changes

- Updated dependencies
  [[`357b2ee`](https://github.com/ardatan/graphql-tools/commit/357b2ee6eef5e1f3b2b067728e9b167b1c2f82e5),
  [`0a3e193`](https://github.com/ardatan/graphql-tools/commit/0a3e193e1ed70bd744375bfb4a10e515ecf59019),
  [`357b2ee`](https://github.com/ardatan/graphql-tools/commit/357b2ee6eef5e1f3b2b067728e9b167b1c2f82e5)]:
  - @graphql-tools/schema@10.0.17
  - @graphql-tools/utils@10.8.0

## 8.0.12

### Patch Changes

- Updated dependencies
  [[`53bb601`](https://github.com/ardatan/graphql-tools/commit/53bb60104782738f51a2c2de42d6da7aba191537),
  [`53bb601`](https://github.com/ardatan/graphql-tools/commit/53bb60104782738f51a2c2de42d6da7aba191537)]:
  - @graphql-tools/utils@10.7.2
  - @graphql-tools/schema@10.0.16

## 8.0.11

### Patch Changes

- Updated dependencies
  [[`4912f19`](https://github.com/ardatan/graphql-tools/commit/4912f19b290a06c603b00e268d49abebddc3fd6d)]:
  - @graphql-tools/utils@10.7.1
  - @graphql-tools/schema@10.0.15

## 8.0.10

### Patch Changes

- Updated dependencies
  [[`2c70d27`](https://github.com/ardatan/graphql-tools/commit/2c70d276c510be18f7ce9e966c4653ff3c9b2641)]:
  - @graphql-tools/utils@10.7.0
  - @graphql-tools/schema@10.0.14

## 8.0.9

### Patch Changes

- Updated dependencies
  [[`6a8123b`](https://github.com/ardatan/graphql-tools/commit/6a8123be34d3270e4e6a628c7b4ef35fa66f52a1)]:
  - @graphql-tools/utils@10.6.4
  - @graphql-tools/schema@10.0.13

## 8.0.8

### Patch Changes

- Updated dependencies
  [[`020b9e4`](https://github.com/ardatan/graphql-tools/commit/020b9e47b51f9847bf915de5faefe09dc04d9612)]:
  - @graphql-tools/schema@10.0.12
  - @graphql-tools/utils@10.6.3

## 8.0.7

### Patch Changes

- [#6662](https://github.com/ardatan/graphql-tools/pull/6662)
  [`696a0d5`](https://github.com/ardatan/graphql-tools/commit/696a0d5ac9232baebe730226fe9ea9d6e3b98679)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/schema@^10.0.10` ↗︎](https://www.npmjs.com/package/@graphql-tools/schema/v/10.0.10)
    (from `^10.0.9`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/utils@^10.6.1` ↗︎](https://www.npmjs.com/package/@graphql-tools/utils/v/10.6.1)
    (from `^10.6.0`, in `dependencies`)
- Updated dependencies
  [[`696a0d5`](https://github.com/ardatan/graphql-tools/commit/696a0d5ac9232baebe730226fe9ea9d6e3b98679),
  [`1b24656`](https://github.com/ardatan/graphql-tools/commit/1b24656d3d13274820e52bede56991b0c54e8060)]:
  - @graphql-tools/schema@10.0.11
  - @graphql-tools/utils@10.6.2

## 8.0.6

### Patch Changes

- Updated dependencies
  [[`1e02935`](https://github.com/ardatan/graphql-tools/commit/1e0293562961fb12b267235e5aa6d0e83d0e7d0f)]:
  - @graphql-tools/utils@10.6.1
  - @graphql-tools/schema@10.0.10

## 8.0.5

### Patch Changes

- Updated dependencies
  [[`414e404`](https://github.com/ardatan/graphql-tools/commit/414e404a06478ea8ddd1065bd765de14af0f6c43)]:
  - @graphql-tools/utils@10.6.0
  - @graphql-tools/schema@10.0.9

## 8.0.4

### Patch Changes

- Updated dependencies
  [[`dc5043b`](https://github.com/ardatan/graphql-tools/commit/dc5043bb7c9afaca907c242eb6bf65e8019d79c4)]:
  - @graphql-tools/utils@10.5.6
  - @graphql-tools/schema@10.0.8

## 8.0.3

### Patch Changes

- Updated dependencies
  [[`cf2ce5e`](https://github.com/ardatan/graphql-tools/commit/cf2ce5ed4773087cc324599f2812f4fb91398b21)]:
  - @graphql-tools/utils@10.5.5
  - @graphql-tools/schema@10.0.7

## 8.0.2

### Patch Changes

- [#5913](https://github.com/ardatan/graphql-tools/pull/5913)
  [`83c0af0`](https://github.com/ardatan/graphql-tools/commit/83c0af0713ff2ce55ccfb97a1810ecfecfeab703)
  Thanks [@enisdenjo](https://github.com/enisdenjo)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/schema@^10.0.2` ↗︎](https://www.npmjs.com/package/@graphql-tools/schema/v/10.0.2)
    (from `^10.0.0`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/utils@^10.0.13` ↗︎](https://www.npmjs.com/package/@graphql-tools/utils/v/10.0.13)
    (from `^10.0.11`, in `dependencies`)
- Updated dependencies
  [[`83c0af0`](https://github.com/ardatan/graphql-tools/commit/83c0af0713ff2ce55ccfb97a1810ecfecfeab703)]:
  - @graphql-tools/schema@10.0.3

## 8.0.1

### Patch Changes

- [#4886](https://github.com/ardatan/graphql-tools/pull/4886)
  [`d3fe8d8c`](https://github.com/ardatan/graphql-tools/commit/d3fe8d8c153e94de9294bff5fe3128607bb102bc)
  Thanks [@ldiqual](https://github.com/ardatan)! - Print debug timer logs by respecting the filters
  in DEBUG env var

- Updated dependencies
  [[`d3fe8d8c`](https://github.com/ardatan/graphql-tools/commit/d3fe8d8c153e94de9294bff5fe3128607bb102bc)]:
  - @graphql-tools/utils@10.0.11

## 8.0.0

### Major Changes

- [#5274](https://github.com/ardatan/graphql-tools/pull/5274)
  [`944a68e8`](https://github.com/ardatan/graphql-tools/commit/944a68e8becf9c86b4c97fd17c372d98a285b955)
  Thanks [@ardatan](https://github.com/ardatan)! - Drop Node 14 support. Require Node.js `>= 16`

### Patch Changes

- Updated dependencies
  [[`944a68e8`](https://github.com/ardatan/graphql-tools/commit/944a68e8becf9c86b4c97fd17c372d98a285b955),
  [`944a68e8`](https://github.com/ardatan/graphql-tools/commit/944a68e8becf9c86b4c97fd17c372d98a285b955)]:
  - @graphql-tools/schema@10.0.0
  - @graphql-tools/utils@10.0.0

## 7.8.14

### Patch Changes

- [`1c95368a`](https://github.com/ardatan/graphql-tools/commit/1c95368aea868be537d956ba5e994cde58dfee41)
  Thanks [@ardatan](https://github.com/ardatan)! - Use ranged versions for dependencies

- Updated dependencies
  [[`1c95368a`](https://github.com/ardatan/graphql-tools/commit/1c95368aea868be537d956ba5e994cde58dfee41)]:
  - @graphql-tools/schema@9.0.18

## 7.8.13

### Patch Changes

- Updated dependencies []:
  - @graphql-tools/schema@9.0.17

## 7.8.12

### Patch Changes

- Updated dependencies
  [[`b5c8f640`](https://github.com/ardatan/graphql-tools/commit/b5c8f6407b74466ed0d2989000458cb59239e9af)]:
  - @graphql-tools/utils@9.2.1
  - @graphql-tools/schema@9.0.16

## 7.8.11

### Patch Changes

- Updated dependencies
  [[`a94217e9`](https://github.com/ardatan/graphql-tools/commit/a94217e920c5d6237471ab6ad4d96cf230984177),
  [`62d074be`](https://github.com/ardatan/graphql-tools/commit/62d074be48779b1e096e056ca1233822c421dc99)]:
  - @graphql-tools/utils@9.2.0
  - @graphql-tools/schema@9.0.15

## 7.8.10

### Patch Changes

- Updated dependencies []:
  - @graphql-tools/schema@9.0.14

## 7.8.9

### Patch Changes

- Updated dependencies
  [[`a4d36fcc`](https://github.com/ardatan/graphql-tools/commit/a4d36fccce6113843a55b77c96328727f4c748bc),
  [`e3ec35ed`](https://github.com/ardatan/graphql-tools/commit/e3ec35ed27d4a329739c8da6be06ce74c8f25591)]:
  - @graphql-tools/schema@9.0.13
  - @graphql-tools/utils@9.1.4

## 7.8.8

### Patch Changes

- Updated dependencies
  [[`904fe770`](https://github.com/ardatan/graphql-tools/commit/904fe770a355ee3d79464c3bbf0375d2dcd64759)]:
  - @graphql-tools/utils@9.1.3
  - @graphql-tools/schema@9.0.12

## 7.8.7

### Patch Changes

- Updated dependencies
  [[`13c24883`](https://github.com/ardatan/graphql-tools/commit/13c24883004d5330f7402cb20566e37535c5729b)]:
  - @graphql-tools/utils@9.1.2
  - @graphql-tools/schema@9.0.11

## 7.8.6

### Patch Changes

- Updated dependencies
  [[`7411a5e7`](https://github.com/ardatan/graphql-tools/commit/7411a5e71a8138d9ccfe907b1fb01e62fcbb0cdb)]:
  - @graphql-tools/utils@9.1.1
  - @graphql-tools/schema@9.0.10

## 7.8.5

### Patch Changes

- Updated dependencies
  [[`c0639dd0`](https://github.com/ardatan/graphql-tools/commit/c0639dd0065db1b5bcedaabf58b11945714bab8d)]:
  - @graphql-tools/utils@9.1.0
  - @graphql-tools/schema@9.0.9

## 7.8.4

### Patch Changes

- Updated dependencies
  [[`d83b1960`](https://github.com/ardatan/graphql-tools/commit/d83b19605be71481ccf8effd80d5254423ea811a)]:
  - @graphql-tools/utils@9.0.1
  - @graphql-tools/schema@9.0.8

## 7.8.3

### Patch Changes

- Updated dependencies
  [[`80836fa7`](https://github.com/ardatan/graphql-tools/commit/80836fa78af3c6e61c61fe4d3bc52831b2c58931),
  [`8f6d3efc`](https://github.com/ardatan/graphql-tools/commit/8f6d3efc92b25236f5a3a761ea7ba2f0a7c7f550),
  [`80836fa7`](https://github.com/ardatan/graphql-tools/commit/80836fa78af3c6e61c61fe4d3bc52831b2c58931),
  [`80836fa7`](https://github.com/ardatan/graphql-tools/commit/80836fa78af3c6e61c61fe4d3bc52831b2c58931),
  [`80836fa7`](https://github.com/ardatan/graphql-tools/commit/80836fa78af3c6e61c61fe4d3bc52831b2c58931)]:
  - @graphql-tools/utils@9.0.0
  - @graphql-tools/schema@9.0.7

## 7.8.2

### Patch Changes

- Updated dependencies
  [[`f7daf777`](https://github.com/ardatan/graphql-tools/commit/f7daf7777cc214801886e4a45c0389bc5837d175)]:
  - @graphql-tools/utils@8.13.1
  - @graphql-tools/schema@9.0.6

## 7.8.1

### Patch Changes

- Updated dependencies
  [[`df5848b8`](https://github.com/ardatan/graphql-tools/commit/df5848b85102827f004f23aded7cf802cdcde00f),
  [`df5848b8`](https://github.com/ardatan/graphql-tools/commit/df5848b85102827f004f23aded7cf802cdcde00f),
  [`df5848b8`](https://github.com/ardatan/graphql-tools/commit/df5848b85102827f004f23aded7cf802cdcde00f)]:
  - @graphql-tools/utils@8.13.0
  - @graphql-tools/schema@9.0.5

## 7.8.0

### Minor Changes

- [#4752](https://github.com/ardatan/graphql-tools/pull/4752)
  [`19762665`](https://github.com/ardatan/graphql-tools/commit/19762665815425c597e186ada436b3359c6ba1e9)
  Thanks [@ardatan](https://github.com/ardatan)! - More verbose output to the log about durations
  taken by individual phases if `DEBUG=1` is provided as an env var

## 7.7.7

### Patch Changes

- Updated dependencies
  [[`43c736bd`](https://github.com/ardatan/graphql-tools/commit/43c736bd1865c00898966a7ed14060496c9e6a0c)]:
  - @graphql-tools/utils@8.12.0
  - @graphql-tools/schema@9.0.4

## 7.7.6

### Patch Changes

- Updated dependencies
  [[`71cb4fae`](https://github.com/ardatan/graphql-tools/commit/71cb4faeb0833a228520a7bc2beed8ac7274443f),
  [`403ed450`](https://github.com/ardatan/graphql-tools/commit/403ed4507eff7cd509f410f7542a702da72e1a9a)]:
  - @graphql-tools/utils@8.11.0
  - @graphql-tools/schema@9.0.3

## 7.7.5

### Patch Changes

- Updated dependencies
  [[`4fe3d9c0`](https://github.com/ardatan/graphql-tools/commit/4fe3d9c037e9c138bd8a9b04b3977d74eba32c97)]:
  - @graphql-tools/utils@8.10.1
  - @graphql-tools/schema@9.0.2

## 7.7.4

### Patch Changes

- Updated dependencies
  [[`2609d71f`](https://github.com/ardatan/graphql-tools/commit/2609d71f7c3a0ef2b381c51d9ce60b0de49f9b27)]:
  - @graphql-tools/utils@8.10.0
  - @graphql-tools/schema@9.0.1

## 7.7.3

### Patch Changes

- [`821ef03c`](https://github.com/ardatan/graphql-tools/commit/821ef03cf04ed7a0bb58fd5e6ce2ed8439e34f54)
  Thanks [@ardatan](https://github.com/ardatan)! - Fix import for ESM support

## 7.7.2

### Patch Changes

- [#4624](https://github.com/ardatan/graphql-tools/pull/4624)
  [`e3167edc`](https://github.com/ardatan/graphql-tools/commit/e3167edc98172fda88ce2306c10c7d4a23d91d67)
  Thanks [@n1ru4l](https://github.com/n1ru4l)! - Fix CommonJS TypeScript resolution with
  `moduleResolution` `node16` or `nodenext`

- Updated dependencies
  [[`8cc8721f`](https://github.com/ardatan/graphql-tools/commit/8cc8721fbbff3c978fd67d162df833d6973c1860),
  [`e3167edc`](https://github.com/ardatan/graphql-tools/commit/e3167edc98172fda88ce2306c10c7d4a23d91d67)]:
  - @graphql-tools/schema@9.0.0
  - @graphql-tools/utils@8.9.1

## 7.7.1

### Patch Changes

- Updated dependencies [2a3b45e3]
  - @graphql-tools/utils@8.9.0
  - @graphql-tools/schema@8.5.1

## 7.7.0

### Minor Changes

- d76a299c: Support TypeScript module resolution.

### Patch Changes

- Updated dependencies [a0abbbcd]
- Updated dependencies [d76a299c]
  - @graphql-tools/utils@8.8.0
  - @graphql-tools/schema@8.5.0

## 7.6.0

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

- 4914970b: No longer call `mergeSchemas` if a single schema is loaded. Previously all typeDefs and
  resolvers were extracted and the schema was rebuilt from scratch. But this is not necessary if
  there is only one schema loaded with `loadSchema`
- Updated dependencies [4914970b]
  - @graphql-tools/schema@8.4.0
  - @graphql-tools/utils@8.7.0

## 7.5.14

### Patch Changes

- 041c5ba1: Use caret range for the tslib dependency
- Updated dependencies [041c5ba1]
  - @graphql-tools/schema@8.3.14
  - @graphql-tools/utils@8.6.13

## 7.5.13

### Patch Changes

- Updated dependencies [da7ad43b]
  - @graphql-tools/utils@8.6.12
  - @graphql-tools/schema@8.3.13

## 7.5.12

### Patch Changes

- Updated dependencies [c0762ee3]
  - @graphql-tools/utils@8.6.11
  - @graphql-tools/schema@8.3.12

## 7.5.11

### Patch Changes

- Updated dependencies [0fc510cb]
  - @graphql-tools/utils@8.6.10
  - @graphql-tools/schema@8.3.11

## 7.5.10

### Patch Changes

- Updated dependencies [31a33e2b]
  - @graphql-tools/utils@8.6.9
  - @graphql-tools/schema@8.3.10

## 7.5.9

### Patch Changes

- Updated dependencies [cb238877]
  - @graphql-tools/utils@8.6.8
  - @graphql-tools/schema@8.3.9

## 7.5.8

### Patch Changes

- Updated dependencies [0bbb1769]
  - @graphql-tools/utils@8.6.7
  - @graphql-tools/schema@8.3.8

## 7.5.7

### Patch Changes

- Updated dependencies [904c0847]
  - @graphql-tools/utils@8.6.6
  - @graphql-tools/schema@8.3.7

## 7.5.6

### Patch Changes

- Updated dependencies [722abad7]
  - @graphql-tools/schema@8.3.6

## 7.5.5

### Patch Changes

- Updated dependencies [be2c02d7]
  - @graphql-tools/utils@8.6.5
  - @graphql-tools/schema@8.3.5

## 7.5.4

### Patch Changes

- Updated dependencies [d36d530b]
  - @graphql-tools/utils@8.6.4
  - @graphql-tools/schema@8.3.4

## 7.5.3

### Patch Changes

- 0c0c6857: fix - align versions
- Updated dependencies [0c0c6857]
  - @graphql-tools/schema@8.3.3

## 7.5.2

### Patch Changes

- 18341363: feat(visitResult): ignore if field not present in visited object
- Updated dependencies [18341363]
  - @graphql-tools/schema@8.3.2
  - @graphql-tools/utils@8.6.2

## 7.5.1

### Patch Changes

- 2e437eba: Fix type error on NON_OPERATION_KINDS when using with graphql@15
- 7c6b28e6: Changes to the documentation regarding processImport
- Updated dependencies [69b316c2]
  - @graphql-tools/utils@8.6.0

## 7.5.0

### Minor Changes

- b107413a: feat(load): support custom require for custom loaders

### Patch Changes

- Updated dependencies [7b5d72c5]
  - @graphql-tools/utils@8.5.5

## 7.4.1

### Patch Changes

- 4bfb3428: enhance: use ^ for tslib dependency
- Updated dependencies [4bfb3428]
  - @graphql-tools/schema@8.3.1
  - @graphql-tools/utils@8.5.1

## 7.4.0

### Minor Changes

- 149afddb: fix: getting ready for GraphQL v16

### Patch Changes

- Updated dependencies [149afddb]
  - @graphql-tools/schema@8.3.0
  - @graphql-tools/utils@8.4.0

## 7.3.2

### Patch Changes

- 8079d43a: Fix loadSchema no longer accepting options.schemas

## 7.3.1

### Patch Changes

- 652c21d7: #3327 - Transitive schema definition dependencies are now included in building out the
  full dependency structure.
- Updated dependencies [da157d62]
  - @graphql-tools/utils@8.2.3

## 7.3.0

### Minor Changes

- 5225cc71: feat(load): sort the final schema if "sort" option is provided

### Patch Changes

- 9a005161: fix(merge): convertExtensions should convert extensions to regular definitions not other
  way around

## 7.2.0

### Minor Changes

- c5b0719c: feat: GraphQL v16 support

### Patch Changes

- Updated dependencies [c5b0719c]
- Updated dependencies [c5b0719c]
- Updated dependencies [c5b0719c]
- Updated dependencies [c5b0719c]
- Updated dependencies [c5b0719c]
  - @graphql-tools/utils@8.2.0
  - @graphql-tools/schema@8.2.0

## 7.1.9

### Patch Changes

- c8c13ed1: enhance: remove TypeMap and small improvements
- c8c13ed1: enhance(load): handle multiple errors correctly
- Updated dependencies [c8c13ed1]
  - @graphql-tools/utils@8.1.2

## 7.1.8

### Patch Changes

- 98fa4a51: fix loading of custom loaders regression that caused custom loaders to fail

## 7.1.7

### Patch Changes

- e50852e6: use version ranges instead of a fixed version for the graphql-tools package versions
- Updated dependencies [e50852e6]
  - @graphql-tools/schema@8.1.2

## 7.1.6

### Patch Changes

- Updated dependencies [2c807ddb]
  - @graphql-tools/utils@8.1.1
  - @graphql-tools/schema@8.1.1

## 7.1.5

### Patch Changes

- Updated dependencies [b9684631]
- Updated dependencies [9ede806a]
- Updated dependencies [67691b78]
  - @graphql-tools/utils@8.1.0
  - @graphql-tools/schema@8.1.0

## 7.1.4

### Patch Changes

- fdc26730: fix(load): handle cache correctly

## 7.1.3

### Patch Changes

- 78dc790d: fix(load): fix loader cache

## 7.1.2

### Patch Changes

- Updated dependencies [4992b472]
  - @graphql-tools/merge@7.0.0

## 7.1.1

### Patch Changes

- Updated dependencies [04830049]
  - @graphql-tools/utils@8.0.2
  - @graphql-tools/merge@6.2.17

## 7.1.0

### Minor Changes

- 1680874b: enhance(load): includeSources flag now adds extended sources as well

## 7.0.1

### Patch Changes

- Updated dependencies [b823dbaf]
  - @graphql-tools/utils@8.0.1
  - @graphql-tools/merge@6.2.16

## 7.0.0

### Major Changes

- af9a78de: BREAKING CHANGE
  - Now each loader handles glob patterns internally and returns an array of `Source` object instead
    of single `Source`

  - GraphQL Tag Pluck now respects code locations and returns graphql-js `Source` objects for each
    found code block

  - Thanks to the one above, `CodeFileLoader` now returns different `Source` objects for each found
    SDL code block.

### Patch Changes

- c5342de7: Loader.canLoad and Loader.canLoadSync can only handle file paths not glob patterns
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

## 6.2.8

### Patch Changes

- 68946667: fix(merge): fix handling schema definitions with convertExtensions flag
- Updated dependencies [68946667]
  - @graphql-tools/merge@6.2.12

## 6.2.7

### Patch Changes

- 219ed392: enhance(load/module-loader/merge): use getDocumentNodeFromSchema instead of parse and
  printSchemaWithDirectives together
- Updated dependencies [219ed392]
- Updated dependencies [219ed392]
- Updated dependencies [219ed392]
- Updated dependencies [219ed392]
  - @graphql-tools/utils@7.5.0
  - @graphql-tools/merge@6.2.9

## 6.2.6

### Patch Changes

- 8f331aaa: enhance(load/module-loader/merge): use getDocumentNodeFromSchema instead of parse and
  printSchemaWithDirectives together
- Updated dependencies [8f331aaa]
- Updated dependencies [8f331aaa]
- Updated dependencies [8f331aaa]
  - @graphql-tools/utils@7.4.0
  - @graphql-tools/merge@6.2.8

## 6.2.5

### Patch Changes

- Updated dependencies [be1a1575]
  - @graphql-tools/utils@7.0.0
  - @graphql-tools/merge@6.2.5

## 6.2.4

### Patch Changes

- 533d6d53: Bump all packages to allow adjustments
- Updated dependencies [32c3c4f8]
- Updated dependencies [32c3c4f8]
- Updated dependencies [533d6d53]
  - @graphql-tools/merge@6.2.4
  - @graphql-tools/utils@6.2.4
