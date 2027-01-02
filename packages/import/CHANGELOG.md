# @graphql-tools/import

## 8.0.12

### Patch Changes

- Updated dependencies [[`e48e4ba`](https://github.com/ardatan/graphql-tools/commit/e48e4baa77a7a02a954a46c5e3b3fb201a055534)]:
  - @graphql-tools/utils@13.2.5

## 8.0.11

### Patch Changes

- Updated dependencies [[`6fe72ed`](https://github.com/ardatan/graphql-tools/commit/6fe72ed5bdfa751304ecaa7684ef400c78c15043)]:
  - @graphql-tools/utils@13.2.4

## 8.0.10

### Patch Changes

- Updated dependencies [[`9a3f94f`](https://github.com/ardatan/graphql-tools/commit/9a3f94fa82c3a4cfddc4f7506bd5af6e3249670e)]:
  - @graphql-tools/utils@13.2.3

## 8.0.9

### Patch Changes

- Updated dependencies [[`77d599f`](https://github.com/ardatan/graphql-tools/commit/77d599f3f9aea7de2f52eb574c6267d405dcfc24)]:
  - @graphql-tools/utils@13.2.2

## 8.0.8

### Patch Changes

- Updated dependencies [[`cc144f6`](https://github.com/ardatan/graphql-tools/commit/cc144f65952233e0e1a5fc8fba56fb79d585bc1d), [`03f8963`](https://github.com/ardatan/graphql-tools/commit/03f8963fe2e0db3c75c679c8cf75686577fce05e)]:
  - @graphql-tools/utils@13.2.1

## 8.0.7

### Patch Changes

- Updated dependencies [[`6da2904`](https://github.com/ardatan/graphql-tools/commit/6da2904047c9f50309f3c76ce1f5a93f7c846fd3), [`7770067`](https://github.com/ardatan/graphql-tools/commit/7770067cde22f437bf5d4f30f8cf88060a45efda), [`f956bfe`](https://github.com/ardatan/graphql-tools/commit/f956bfee7871fe0ae10b95cb5ca4132739dc08de)]:
  - @graphql-tools/utils@13.2.0

## 8.0.6

### Patch Changes

- [#8577](https://github.com/ardatan/graphql-tools/pull/8577) [`f5b0a19`](https://github.com/ardatan/graphql-tools/commit/f5b0a19f31e5b2bc3618b90216b1103a2e4a48ea) Thanks [@ardatan](https://github.com/ardatan)! - `processImport` keeps the AST nodes collected from `#import` instead of printing every definition to SDL and parsing that string again.
  
  A type that many other types depend on is stored in each of those sets, so the same node was printed over and over. Two files can also carry identical SDL (for example the same `type Query` after a field import). Those are still de-duplicated: skip a node already seen, and skip a second node that prints to the same SDL. The first node is kept. Leading comments stay on that node (for example `# eslint-disable-next-line` above a query).
  
  ```ts
  const document = processImport('./schema.graphql');
  // document.definitions are the nodes parsed from the imported files
  ```
- Updated dependencies [[`7fbc6e7`](https://github.com/ardatan/graphql-tools/commit/7fbc6e7fc4640985e97be21d17c1f6e025e7021f), [`5ceed9d`](https://github.com/ardatan/graphql-tools/commit/5ceed9d16fc776fb5a8ec7b5cf2d585f3a0b082e)]:
  - @graphql-tools/utils@13.1.3

## 8.0.5

### Patch Changes

- Updated dependencies [[`501109b`](https://github.com/ardatan/graphql-tools/commit/501109b28b5b679a2f3d28a50cdaecc41624bee7)]:
  - @graphql-tools/utils@13.1.2

## 8.0.4

### Patch Changes

- Updated dependencies [[`f87bdf4`](https://github.com/ardatan/graphql-tools/commit/f87bdf4545ad2ce7e59f5e18a852069c804e18b6)]:
  - @graphql-tools/utils@13.1.1

## 8.0.3

### Patch Changes

- Updated dependencies [[`4db5750`](https://github.com/ardatan/graphql-tools/commit/4db575007172f9295e82c6d233ebd9c5dae9d6b4)]:
  - @graphql-tools/utils@13.1.0

## 8.0.2

### Patch Changes

- Updated dependencies [[`34b740b`](https://github.com/ardatan/graphql-tools/commit/34b740ba11ef58458fd077b12953d9de81221b11)]:
  - @graphql-tools/utils@13.0.2

## 8.0.1

### Patch Changes

- Updated dependencies [[`15efe55`](https://github.com/ardatan/graphql-tools/commit/15efe550f6b8d5c2073dc4ef812031397ddf3506)]:
  - @graphql-tools/utils@13.0.1

## 8.0.0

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
- Updated dependencies [[`1d70c62`](https://github.com/ardatan/graphql-tools/commit/1d70c6262952b14d774b3871eee91c450baf89a8), [`1d70c62`](https://github.com/ardatan/graphql-tools/commit/1d70c6262952b14d774b3871eee91c450baf89a8)]:
  - @graphql-tools/utils@13.0.0

## 7.2.4

### Patch Changes

- [#8445](https://github.com/ardatan/graphql-tools/pull/8445) [`82457d1`](https://github.com/ardatan/graphql-tools/commit/82457d1f5ba4b4fa7ec475e9cc3713a0b2b139e8) Thanks [@ardatan](https://github.com/ardatan)! - dependencies updates:
    - Updated dependency [`@graphql-tools/utils@^12.0.4` ↗︎](https://www.npmjs.com/package/@graphql-tools/utils/v/12.0.4) (from `^12.0.3`, in `dependencies`)
- Updated dependencies [[`98673c3`](https://github.com/ardatan/graphql-tools/commit/98673c3531ce0a1b5f5f89e99b3554da5581418d), [`a75d725`](https://github.com/ardatan/graphql-tools/commit/a75d72530f07f6162b45a5627964188cac4cea8b), [`82457d1`](https://github.com/ardatan/graphql-tools/commit/82457d1f5ba4b4fa7ec475e9cc3713a0b2b139e8)]:
  - @graphql-tools/utils@12.1.0

## 7.2.3

### Patch Changes

- Updated dependencies [[`fd95dc9`](https://github.com/ardatan/graphql-tools/commit/fd95dc9c2211ab91d142d58044a80b5f40835b70)]:
  - @graphql-tools/utils@12.0.4

## 7.2.2

### Patch Changes

- Updated dependencies [[`19f5b33`](https://github.com/ardatan/graphql-tools/commit/19f5b3373fd7ace0688d19950fc529ce8347952a)]:
  - @graphql-tools/utils@12.0.3

## 7.2.1

### Patch Changes

- Updated dependencies [[`b1fbba2`](https://github.com/ardatan/graphql-tools/commit/b1fbba2c52ce6b6d6f0aa92b927654d3eeaa0a8d), [`20d36a5`](https://github.com/ardatan/graphql-tools/commit/20d36a5c6eb8fd5524420988e01a48618c450d70)]:
  - @graphql-tools/utils@12.0.2

## 7.2.0

### Minor Changes

- [#8383](https://github.com/ardatan/graphql-tools/pull/8383) [`04e8159`](https://github.com/ardatan/graphql-tools/commit/04e8159dd3ea33f2a0df543efd59d581476f9cf7) Thanks [@ardatan](https://github.com/ardatan)! - `# import` paths may use a `require:` prefix, resolved with Node's `require.resolve` from the importing file. Example: `# import Post from "require:blog-graphql-types/schema.graphql"` or `# import A from "require:./a.graphql"`.

### Patch Changes

- [#8383](https://github.com/ardatan/graphql-tools/pull/8383) [`04e8159`](https://github.com/ardatan/graphql-tools/commit/04e8159dd3ea33f2a0df543efd59d581476f9cf7) Thanks [@ardatan](https://github.com/ardatan)! - `# import "./file.graphql"` (space after `#`) is a valid default import, and `#import` is processed even when it is not the first non-blank line of the file.

- [#8383](https://github.com/ardatan/graphql-tools/pull/8383) [`04e8159`](https://github.com/ardatan/graphql-tools/commit/04e8159dd3ea33f2a0df543efd59d581476f9cf7) Thanks [@ardatan](https://github.com/ardatan)! - Keep leading GraphQL comments (for example `# eslint-disable-next-line` above a query) when `#import` merges documents. Previously `processImport` reprinted definitions and dropped those comments from the merged source.

- [#8383](https://github.com/ardatan/graphql-tools/pull/8383) [`04e8159`](https://github.com/ardatan/graphql-tools/commit/04e8159dd3ea33f2a0df543efd59d581476f9cf7) Thanks [@ardatan](https://github.com/ardatan)! - `# import *` keeps unreferenced types that carry a federation `@key` (subgraph entities). Other unused types are still tree-shaken, matching existing `import *` tests.

- [#8383](https://github.com/ardatan/graphql-tools/pull/8383) [`04e8159`](https://github.com/ardatan/graphql-tools/commit/04e8159dd3ea33f2a0df543efd59d581476f9cf7) Thanks [@ardatan](https://github.com/ardatan)! - Named `# import` of a type no longer drops interfaces implemented by union members.
  
  Before this, a file like:
  
  ```graphql
  # import Foo from "./types.graphql"
  
  type Query {
    foo: Foo
  }
  ```
  
  with `types.graphql` containing `type Foo { pet: Pet }`, `union Pet = Cat | Dog`, and `type Cat implements Animal` built an invalid schema (`Unknown type "Animal"`). `Cat` and `Dog` were pulled in through the union, but `Animal` was not.
  
  Forward dependencies (fields, `implements`, union members) are now closed transitively. Reverse implementers are still attached only when the interface itself is the import, so `# import Query.posts` does not pull every other `Query` field.
- Updated dependencies [[`60db079`](https://github.com/ardatan/graphql-tools/commit/60db079ef847a3a6cfad6053fee2c8f4021b43aa), [`57e316d`](https://github.com/ardatan/graphql-tools/commit/57e316d1ee21668761d6b8ad7692e494db8ffab4), [`1c1c5a0`](https://github.com/ardatan/graphql-tools/commit/1c1c5a02931d3e444401beef6d6765054d29369d), [`1c1c5a0`](https://github.com/ardatan/graphql-tools/commit/1c1c5a02931d3e444401beef6d6765054d29369d), [`0b9529f`](https://github.com/ardatan/graphql-tools/commit/0b9529f1988fd36186a7c106a6efe0356f1b7f2e)]:
  - @graphql-tools/utils@12.0.1

## 7.1.19

### Patch Changes

- [#8259](https://github.com/ardatan/graphql-tools/pull/8259)
  [`85f1de0`](https://github.com/ardatan/graphql-tools/commit/85f1de00a8ac33d82a2d5a3cea2aef235b0e4e26)
  Thanks [@lemonmade](https://github.com/lemonmade)! - perf(import): remove redundant work in
  `addDefinition`'s dependency traversal

  `addDefinition` recurses across the whole dependency graph while assembling each definition's
  imported dependencies. Two things were repeated on every call:

  - `visitedFiles.get(filePath)` — invariant for the duration of the `processImport` call, so it's
    now looked up once and hoisted out of the recursion.
  - the per-field dependency-name derivation (`visitFieldDefinitionNode` /
    `visitInputValueDefinitionNode` into a fresh `Map`) — a pure function of the field node and the
    file's static dependency map, so it's now memoized by field identity instead of recomputed every
    time the owning definition is added to a set.

  Pure performance change; output is unchanged (the existing import tests pass and a real-world
  ~12k-line schema produces byte-identical results). Building on the `print` memoization, this took
  the same codegen pass from ~17s to ~13s. The remaining cost is the O(n²) shape of the closure
  traversal itself (each definition's transitive set is still rebuilt independently); reducing that
  is left for a follow-up as it's a more invasive change.

- [#8258](https://github.com/ardatan/graphql-tools/pull/8258)
  [`6bacf57`](https://github.com/ardatan/graphql-tools/commit/6bacf57f37d105ccd056b29539a9d447091dc861)
  Thanks [@lemonmade](https://github.com/lemonmade)! - perf(import): memoize `print` per node when
  assembling imported definitions

  `processImport` de-duplicates the collected definitions by printing each one to SDL and comparing
  the strings. A single definition node appears in many of the dependency sets (any
  widely-referenced type is pulled in by every definition that depends on it), so `print` was called
  roughly O(n²) times for n unique nodes. For large, densely-connected schemas this print/visit work
  dominates import time.

  Memoizing `print` by node identity makes each unique node print at most once. `print` is a pure
  function of its node, so the output is identical; this is a pure performance change. On a
  ~12k-line schema imported across three projects, this reduced a downstream codegen pass from ~133s
  to ~17s.

- Updated dependencies
  [[`2273c21`](https://github.com/ardatan/graphql-tools/commit/2273c21960fa12b59f7793c01ee024b1cef002e6)]:
  - @graphql-tools/utils@12.0.0

## 7.1.18

### Patch Changes

- Updated dependencies
  [[`e90719b`](https://github.com/ardatan/graphql-tools/commit/e90719baf08bf1aa7b372759dd197ac27e71dc64)]:
  - @graphql-tools/utils@11.2.2

## 7.1.17

### Patch Changes

- Updated dependencies
  [[`615c1a2`](https://github.com/ardatan/graphql-tools/commit/615c1a27f2a379eac74127815effc8e062bdc47c)]:
  - @graphql-tools/utils@11.2.1

## 7.1.16

### Patch Changes

- Updated dependencies
  [[`2609c94`](https://github.com/ardatan/graphql-tools/commit/2609c94954bff598f0d38aac629a2ec955adbc44)]:
  - @graphql-tools/utils@11.2.0

## 7.1.15

### Patch Changes

- Updated dependencies
  [[`981d461`](https://github.com/ardatan/graphql-tools/commit/981d4618e16c2697a19c96b55d5f84186079f63d)]:
  - @graphql-tools/utils@11.1.1

## 7.1.14

### Patch Changes

- Updated dependencies
  [[`a4b7dce`](https://github.com/ardatan/graphql-tools/commit/a4b7dceaeec9561bf77b8a0804774b604b97b060)]:
  - @graphql-tools/utils@11.1.0

## 7.1.13

### Patch Changes

- Updated dependencies
  [[`ae36a0e`](https://github.com/ardatan/graphql-tools/commit/ae36a0ebc2464665d5be13d167485bf173d96313)]:
  - @graphql-tools/utils@11.0.1

## 7.1.12

### Patch Changes

- [#8019](https://github.com/ardatan/graphql-tools/pull/8019)
  [`5d6bcc4`](https://github.com/ardatan/graphql-tools/commit/5d6bcc49c5aa3bf8238ee946e41698a9bc6d44be)
  Thanks [@ardatan](https://github.com/ardatan)! - dependencies updates:
  - Removed dependency
    [`@theguild/federation-composition@^0.22.0` ↗︎](https://www.npmjs.com/package/@theguild/federation-composition/v/0.22.0)
    (from `dependencies`)

## 7.1.11

### Patch Changes

- [#7989](https://github.com/ardatan/graphql-tools/pull/7989)
  [`417d875`](https://github.com/ardatan/graphql-tools/commit/417d8758cf2760ce561fe6d02f97a868604e2a2d)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@theguild/federation-composition@^0.22.0` ↗︎](https://www.npmjs.com/package/@theguild/federation-composition/v/0.22.0)
    (from `^0.21.3`, in `dependencies`)

- [#7990](https://github.com/ardatan/graphql-tools/pull/7990)
  [`0e4d00e`](https://github.com/ardatan/graphql-tools/commit/0e4d00efc89fd2f170a1fad9a0db9641b23d3976)
  Thanks [@dependabot](https://github.com/apps/dependabot)! - dependencies updates:
  - Updated dependency
    [`@theguild/federation-composition@^0.22.0` ↗︎](https://www.npmjs.com/package/@theguild/federation-composition/v/0.22.0)
    (from `^0.21.3`, in `dependencies`)

## 7.1.10

### Patch Changes

- [#7850](https://github.com/ardatan/graphql-tools/pull/7850)
  [`6047348`](https://github.com/ardatan/graphql-tools/commit/60473486b0c65a4334389456081003785db9c9ac)
  Thanks [@dependabot](https://github.com/apps/dependabot)! - dependencies updates:
  - Updated dependency
    [`@theguild/federation-composition@^0.21.2` ↗︎](https://www.npmjs.com/package/@theguild/federation-composition/v/0.21.2)
    (from `^0.21.1`, in `dependencies`)

- [#7864](https://github.com/ardatan/graphql-tools/pull/7864)
  [`e55d7e7`](https://github.com/ardatan/graphql-tools/commit/e55d7e708c2655e561fcc0a286c7d6139c5d2ebf)
  Thanks [@dependabot](https://github.com/apps/dependabot)! - dependencies updates:
  - Updated dependency
    [`@theguild/federation-composition@^0.21.3` ↗︎](https://www.npmjs.com/package/@theguild/federation-composition/v/0.21.3)
    (from `^0.21.2`, in `dependencies`)

## 7.1.9

### Patch Changes

- [#7798](https://github.com/ardatan/graphql-tools/pull/7798)
  [`86c350d`](https://github.com/ardatan/graphql-tools/commit/86c350d6a4b6964e330609a59f5096820bf2daf0)
  Thanks [@dependabot](https://github.com/apps/dependabot)! - dependencies updates:
  - Updated dependency
    [`@theguild/federation-composition@^0.21.1` ↗︎](https://www.npmjs.com/package/@theguild/federation-composition/v/0.21.1)
    (from `^0.21.0`, in `dependencies`)
- Updated dependencies
  [[`6f3776c`](https://github.com/ardatan/graphql-tools/commit/6f3776c06e80aa6b793be9742e9b2453f8746276)]:
  - @graphql-tools/utils@11.0.0

## 7.1.8

### Patch Changes

- [#7588](https://github.com/ardatan/graphql-tools/pull/7588)
  [`2118a80`](https://github.com/ardatan/graphql-tools/commit/2118a80e2658076745ef314fc10e2030d7148394)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - dependencies updates:
  - Updated dependency
    [`@theguild/federation-composition@^0.21.0` ↗︎](https://www.npmjs.com/package/@theguild/federation-composition/v/0.21.0)
    (from `^0.20.2`, in `dependencies`)

- [#7721](https://github.com/ardatan/graphql-tools/pull/7721)
  [`92f1622`](https://github.com/ardatan/graphql-tools/commit/92f1622b89d56e80983d9c50312159c0d8270ecb)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@theguild/federation-composition@^0.21.0` ↗︎](https://www.npmjs.com/package/@theguild/federation-composition/v/0.21.0)
    (from `^0.20.2`, in `dependencies`)
- Updated dependencies
  [[`2118a80`](https://github.com/ardatan/graphql-tools/commit/2118a80e2658076745ef314fc10e2030d7148394)]:
  - @graphql-tools/utils@10.11.0

## 7.1.7

### Patch Changes

- [#7695](https://github.com/ardatan/graphql-tools/pull/7695)
  [`8a2a507`](https://github.com/ardatan/graphql-tools/commit/8a2a507d8d6415da14e8f31078460b23568f5ae1)
  Thanks [@hugo-vrijswijk](https://github.com/hugo-vrijswijk)! - Add `oneOf` to built-in directives
  list

## 7.1.6

### Patch Changes

- Updated dependencies
  [[`2fe123a`](https://github.com/ardatan/graphql-tools/commit/2fe123aedaa9f996cd30bbffa43dcba864c13bc9)]:
  - @graphql-tools/utils@10.10.3

## 7.1.5

### Patch Changes

- Updated dependencies
  [[`dddc5f6`](https://github.com/ardatan/graphql-tools/commit/dddc5f6cc5fa3208dc14a850e25a183b797a5f71)]:
  - @graphql-tools/utils@10.10.2

## 7.1.4

### Patch Changes

- Updated dependencies
  [[`fbb58b5`](https://github.com/ardatan/graphql-tools/commit/fbb58b51c4993ba9680ce6c2ef7203ab3a142713)]:
  - @graphql-tools/utils@10.10.1

## 7.1.3

### Patch Changes

- [#7545](https://github.com/ardatan/graphql-tools/pull/7545)
  [`5265f8e`](https://github.com/ardatan/graphql-tools/commit/5265f8eae7b5f502a6662bd43881a4479b1baec2)
  Thanks [@jdolle](https://github.com/jdolle)! - add import support for federation v2.10 features

- Updated dependencies
  [[`fd105f4`](https://github.com/ardatan/graphql-tools/commit/fd105f4e3a81a32050b5a104d1040ffbb86c6ff5),
  [`fded91e`](https://github.com/ardatan/graphql-tools/commit/fded91e34c19cabdcca1bc49146fda1b8fd5661c),
  [`3b99a9b`](https://github.com/ardatan/graphql-tools/commit/3b99a9b6c6f190b2108dc6571bb64a7c3319edd6)]:
  - @graphql-tools/utils@10.10.0

## 7.1.2

### Patch Changes

- [`41cc67a`](https://github.com/ardatan/graphql-tools/commit/41cc67a75865dc812178b0748759daa71c6f98a8)
  Thanks [@renovate[bot]](https://github.com/renovate%5Bbot%5D)! - dependencies updates:
  - Updated dependency
    [`@theguild/federation-composition@^0.20.0` ↗︎](https://www.npmjs.com/package/@theguild/federation-composition/v/0.20.0)
    (from `^0.19.0`, in `dependencies`)

## 7.1.1

### Patch Changes

- [#7433](https://github.com/ardatan/graphql-tools/pull/7433)
  [`07124d5`](https://github.com/ardatan/graphql-tools/commit/07124d5c146affa8c379bd9c888e2faf31a0c245)
  Thanks [@HunterLarco](https://github.com/HunterLarco)! - Fix support for absolute path aliases in
  GraphQL imports

  Path aliases configured with absolute paths (e.g., `/*` → `src/*`) now work correctly alongside
  relative aliases (e.g., `@/*` → `src/*`). This allows more flexible aliasing configurations when
  using [tsconfig.json#paths](https://www.typescriptlang.org/tsconfig/#paths) syntax for GraphQL
  imports.

- [#7437](https://github.com/ardatan/graphql-tools/pull/7437)
  [`211ef44`](https://github.com/ardatan/graphql-tools/commit/211ef440ec9615f82deaf74c0b5d760fc9e716e0)
  Thanks [@HunterLarco](https://github.com/HunterLarco)! - enhance GraphQL schema import error
  debugging with source locations

## 7.1.0

### Minor Changes

- [#7310](https://github.com/ardatan/graphql-tools/pull/7310)
  [`692cfeb`](https://github.com/ardatan/graphql-tools/commit/692cfeb444a9e4c8e17f1bbb7cf87914e2230a30)
  Thanks [@HunterLarco](https://github.com/HunterLarco)! - GraphQL schemas in large projects,
  especially monorepos, suffer from fragile and verbose relative import paths that become difficult
  to maintain as projects grow. This change brings TypeScript's popular
  [`tsconfig.json#paths`](https://www.typescriptlang.org/tsconfig/#paths) aliasing syntax to GraphQL
  imports, enabling clean, maintainable import statements across your GraphQL schema files.

  **Before** - Brittle relative imports:

  ```graphql
  #import "../../../shared/models/User.graphql"
  #import "../../../../common/types/Product.graphql"
  ```

  **After** - Clean, semantic aliases:

  ```graphql
  #import "@models/User.graphql"
  #import "@types/Product.graphql"
  ```

  **Configuration Example**

  ```ts
  {
    mappings: {
      '@models/*': path.join(__dirname, './models/*'),
      '@types/*': path.join(__dirname, './shared/types/*'),
    }
  }
  ```

  This change is introduced in a backwards compatible way to ensure no existing use cases are broken
  while using familiar patterns to typescript developers for structuring import aliases.

## 7.0.21

### Patch Changes

- Updated dependencies
  [[`32d0457`](https://github.com/ardatan/graphql-tools/commit/32d0457f3fae53b408bd8de459bf4541fcc14a23)]:
  - @graphql-tools/utils@10.9.1

## 7.0.20

### Patch Changes

- [#7229](https://github.com/ardatan/graphql-tools/pull/7229)
  [`a824120`](https://github.com/ardatan/graphql-tools/commit/a8241205862ebcf294a835da6eb782f777e9fdfb)
  Thanks [@jdolle](https://github.com/jdolle)! - dependencies updates:
  - Added dependency
    [`@theguild/federation-composition@^0.18.3` ↗︎](https://www.npmjs.com/package/@theguild/federation-composition/v/0.18.3)
    (to `dependencies`)

- [#7260](https://github.com/ardatan/graphql-tools/pull/7260)
  [`d15c850`](https://github.com/ardatan/graphql-tools/commit/d15c850d69c3b7d034828f397c8fa59ca30e9b98)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@theguild/federation-composition@^0.19.0` ↗︎](https://www.npmjs.com/package/@theguild/federation-composition/v/0.19.0)
    (from `^0.18.3`, in `dependencies`)

- [#7229](https://github.com/ardatan/graphql-tools/pull/7229)
  [`a824120`](https://github.com/ardatan/graphql-tools/commit/a8241205862ebcf294a835da6eb782f777e9fdfb)
  Thanks [@jdolle](https://github.com/jdolle)! - Adjust dependency and definition logic to include
  federated links

- Updated dependencies
  [[`22af985`](https://github.com/ardatan/graphql-tools/commit/22af98581e983079ec7e53677b905d3d03117524),
  [`53db005`](https://github.com/ardatan/graphql-tools/commit/53db00540c2549748afdeeb65bb45a6c45ce57d3)]:
  - @graphql-tools/utils@10.9.0

## 7.0.19

### Patch Changes

- [#7225](https://github.com/ardatan/graphql-tools/pull/7225)
  [`99e6faf`](https://github.com/ardatan/graphql-tools/commit/99e6faf036f370db13f52b8f414b4c90f417de7a)
  Thanks [@jdolle](https://github.com/jdolle)! - Support 'extend schema' syntax and add 'link' to
  the list of builtins so that it doesnt need a directive definition for federated schemas

## 7.0.18

### Patch Changes

- Updated dependencies
  [[`d123e26`](https://github.com/ardatan/graphql-tools/commit/d123e26b30b4febbbe1780bd32773b60e614dbf0)]:
  - @graphql-tools/utils@10.8.6

## 7.0.17

### Patch Changes

- Updated dependencies
  [[`90a717e`](https://github.com/ardatan/graphql-tools/commit/90a717e35a7e4e51da4fe747cb73544f24698fb7),
  [`26518de`](https://github.com/ardatan/graphql-tools/commit/26518debfcb668e8feb5fb146271a13da92b778a)]:
  - @graphql-tools/utils@10.8.5

## 7.0.16

### Patch Changes

- Updated dependencies
  [[`155944b`](https://github.com/ardatan/graphql-tools/commit/155944b11e7ff1d8816ba3e9a4e4aa035c81f645)]:
  - @graphql-tools/utils@10.8.4

## 7.0.15

### Patch Changes

- Updated dependencies
  [[`4a2eb14`](https://github.com/ardatan/graphql-tools/commit/4a2eb14d0e3394d3dfbb3d83856500c5fb548285)]:
  - @graphql-tools/utils@10.8.3

## 7.0.14

### Patch Changes

- Updated dependencies
  [[`3547bba`](https://github.com/ardatan/graphql-tools/commit/3547bbadd3ad4fa01a950fd685345f7c9c934e2f)]:
  - @graphql-tools/utils@10.8.2

## 7.0.13

### Patch Changes

- Updated dependencies
  [[`651a5dc`](https://github.com/ardatan/graphql-tools/commit/651a5dccb466b04f7fd16561cd264acd306e0711)]:
  - @graphql-tools/utils@10.8.1

## 7.0.12

### Patch Changes

- Updated dependencies
  [[`0a3e193`](https://github.com/ardatan/graphql-tools/commit/0a3e193e1ed70bd744375bfb4a10e515ecf59019),
  [`357b2ee`](https://github.com/ardatan/graphql-tools/commit/357b2ee6eef5e1f3b2b067728e9b167b1c2f82e5)]:
  - @graphql-tools/utils@10.8.0

## 7.0.11

### Patch Changes

- Updated dependencies
  [[`53bb601`](https://github.com/ardatan/graphql-tools/commit/53bb60104782738f51a2c2de42d6da7aba191537),
  [`53bb601`](https://github.com/ardatan/graphql-tools/commit/53bb60104782738f51a2c2de42d6da7aba191537)]:
  - @graphql-tools/utils@10.7.2

## 7.0.10

### Patch Changes

- Updated dependencies
  [[`4912f19`](https://github.com/ardatan/graphql-tools/commit/4912f19b290a06c603b00e268d49abebddc3fd6d)]:
  - @graphql-tools/utils@10.7.1

## 7.0.9

### Patch Changes

- [#6796](https://github.com/ardatan/graphql-tools/pull/6796)
  [`ddfef2c`](https://github.com/ardatan/graphql-tools/commit/ddfef2c322ba66a8dd06f28a5c8006348f1dc0a9)
  Thanks [@ardatan](https://github.com/ardatan)! - Avoid importing `process` and use it from
  `globalThis`. In some cases, `cwd` is not exported with this name in the environment in ESM scope.
- Updated dependencies
  [[`2c70d27`](https://github.com/ardatan/graphql-tools/commit/2c70d276c510be18f7ce9e966c4653ff3c9b2641)]:
  - @graphql-tools/utils@10.7.0

## 7.0.8

### Patch Changes

- Updated dependencies
  [[`6a8123b`](https://github.com/ardatan/graphql-tools/commit/6a8123be34d3270e4e6a628c7b4ef35fa66f52a1)]:
  - @graphql-tools/utils@10.6.4

## 7.0.7

### Patch Changes

- Updated dependencies
  [[`020b9e4`](https://github.com/ardatan/graphql-tools/commit/020b9e47b51f9847bf915de5faefe09dc04d9612)]:
  - @graphql-tools/utils@10.6.3

## 7.0.6

### Patch Changes

- [#6662](https://github.com/ardatan/graphql-tools/pull/6662)
  [`696a0d5`](https://github.com/ardatan/graphql-tools/commit/696a0d5ac9232baebe730226fe9ea9d6e3b98679)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/utils@^10.6.1` ↗︎](https://www.npmjs.com/package/@graphql-tools/utils/v/10.6.1)
    (from `^10.6.0`, in `dependencies`)
- Updated dependencies
  [[`1b24656`](https://github.com/ardatan/graphql-tools/commit/1b24656d3d13274820e52bede56991b0c54e8060)]:
  - @graphql-tools/utils@10.6.2

## 7.0.5

### Patch Changes

- Updated dependencies
  [[`1e02935`](https://github.com/ardatan/graphql-tools/commit/1e0293562961fb12b267235e5aa6d0e83d0e7d0f)]:
  - @graphql-tools/utils@10.6.1

## 7.0.4

### Patch Changes

- Updated dependencies
  [[`414e404`](https://github.com/ardatan/graphql-tools/commit/414e404a06478ea8ddd1065bd765de14af0f6c43)]:
  - @graphql-tools/utils@10.6.0

## 7.0.3

### Patch Changes

- Updated dependencies
  [[`dc5043b`](https://github.com/ardatan/graphql-tools/commit/dc5043bb7c9afaca907c242eb6bf65e8019d79c4)]:
  - @graphql-tools/utils@10.5.6

## 7.0.2

### Patch Changes

- Updated dependencies
  [[`cf2ce5e`](https://github.com/ardatan/graphql-tools/commit/cf2ce5ed4773087cc324599f2812f4fb91398b21)]:
  - @graphql-tools/utils@10.5.5

## 7.0.1

### Patch Changes

- [#5913](https://github.com/ardatan/graphql-tools/pull/5913)
  [`83c0af0`](https://github.com/ardatan/graphql-tools/commit/83c0af0713ff2ce55ccfb97a1810ecfecfeab703)
  Thanks [@enisdenjo](https://github.com/enisdenjo)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/utils@^10.0.13` ↗︎](https://www.npmjs.com/package/@graphql-tools/utils/v/10.0.13)
    (from `^10.0.0`, in `dependencies`)

## 7.0.0

### Major Changes

- [#5274](https://github.com/ardatan/graphql-tools/pull/5274)
  [`944a68e8`](https://github.com/ardatan/graphql-tools/commit/944a68e8becf9c86b4c97fd17c372d98a285b955)
  Thanks [@ardatan](https://github.com/ardatan)! - Drop Node 14 support. Require Node.js `>= 16`

### Patch Changes

- Updated dependencies
  [[`944a68e8`](https://github.com/ardatan/graphql-tools/commit/944a68e8becf9c86b4c97fd17c372d98a285b955),
  [`944a68e8`](https://github.com/ardatan/graphql-tools/commit/944a68e8becf9c86b4c97fd17c372d98a285b955)]:
  - @graphql-tools/utils@10.0.0

## 6.7.18

### Patch Changes

- [`1c95368a`](https://github.com/ardatan/graphql-tools/commit/1c95368aea868be537d956ba5e994cde58dfee41)
  Thanks [@ardatan](https://github.com/ardatan)! - Use ranged versions for dependencies

## 6.7.17

### Patch Changes

- Updated dependencies
  [[`b5c8f640`](https://github.com/ardatan/graphql-tools/commit/b5c8f6407b74466ed0d2989000458cb59239e9af)]:
  - @graphql-tools/utils@9.2.1

## 6.7.16

### Patch Changes

- Updated dependencies
  [[`a94217e9`](https://github.com/ardatan/graphql-tools/commit/a94217e920c5d6237471ab6ad4d96cf230984177),
  [`62d074be`](https://github.com/ardatan/graphql-tools/commit/62d074be48779b1e096e056ca1233822c421dc99)]:
  - @graphql-tools/utils@9.2.0

## 6.7.15

### Patch Changes

- Updated dependencies
  [[`e3ec35ed`](https://github.com/ardatan/graphql-tools/commit/e3ec35ed27d4a329739c8da6be06ce74c8f25591)]:
  - @graphql-tools/utils@9.1.4

## 6.7.14

### Patch Changes

- Updated dependencies
  [[`904fe770`](https://github.com/ardatan/graphql-tools/commit/904fe770a355ee3d79464c3bbf0375d2dcd64759)]:
  - @graphql-tools/utils@9.1.3

## 6.7.13

### Patch Changes

- Updated dependencies
  [[`13c24883`](https://github.com/ardatan/graphql-tools/commit/13c24883004d5330f7402cb20566e37535c5729b)]:
  - @graphql-tools/utils@9.1.2

## 6.7.12

### Patch Changes

- Updated dependencies
  [[`7411a5e7`](https://github.com/ardatan/graphql-tools/commit/7411a5e71a8138d9ccfe907b1fb01e62fcbb0cdb)]:
  - @graphql-tools/utils@9.1.1

## 6.7.11

### Patch Changes

- Updated dependencies
  [[`c0639dd0`](https://github.com/ardatan/graphql-tools/commit/c0639dd0065db1b5bcedaabf58b11945714bab8d)]:
  - @graphql-tools/utils@9.1.0

## 6.7.10

### Patch Changes

- Updated dependencies
  [[`d83b1960`](https://github.com/ardatan/graphql-tools/commit/d83b19605be71481ccf8effd80d5254423ea811a)]:
  - @graphql-tools/utils@9.0.1

## 6.7.9

### Patch Changes

- Updated dependencies
  [[`80836fa7`](https://github.com/ardatan/graphql-tools/commit/80836fa78af3c6e61c61fe4d3bc52831b2c58931),
  [`8f6d3efc`](https://github.com/ardatan/graphql-tools/commit/8f6d3efc92b25236f5a3a761ea7ba2f0a7c7f550),
  [`80836fa7`](https://github.com/ardatan/graphql-tools/commit/80836fa78af3c6e61c61fe4d3bc52831b2c58931),
  [`80836fa7`](https://github.com/ardatan/graphql-tools/commit/80836fa78af3c6e61c61fe4d3bc52831b2c58931),
  [`80836fa7`](https://github.com/ardatan/graphql-tools/commit/80836fa78af3c6e61c61fe4d3bc52831b2c58931)]:
  - @graphql-tools/utils@9.0.0

## 6.7.8

### Patch Changes

- Updated dependencies
  [[`f7daf777`](https://github.com/ardatan/graphql-tools/commit/f7daf7777cc214801886e4a45c0389bc5837d175)]:
  - @graphql-tools/utils@8.13.1

## 6.7.7

### Patch Changes

- Updated dependencies
  [[`df5848b8`](https://github.com/ardatan/graphql-tools/commit/df5848b85102827f004f23aded7cf802cdcde00f),
  [`df5848b8`](https://github.com/ardatan/graphql-tools/commit/df5848b85102827f004f23aded7cf802cdcde00f),
  [`df5848b8`](https://github.com/ardatan/graphql-tools/commit/df5848b85102827f004f23aded7cf802cdcde00f)]:
  - @graphql-tools/utils@8.13.0

## 6.7.6

### Patch Changes

- Updated dependencies
  [[`43c736bd`](https://github.com/ardatan/graphql-tools/commit/43c736bd1865c00898966a7ed14060496c9e6a0c)]:
  - @graphql-tools/utils@8.12.0

## 6.7.5

### Patch Changes

- Updated dependencies
  [[`71cb4fae`](https://github.com/ardatan/graphql-tools/commit/71cb4faeb0833a228520a7bc2beed8ac7274443f),
  [`403ed450`](https://github.com/ardatan/graphql-tools/commit/403ed4507eff7cd509f410f7542a702da72e1a9a)]:
  - @graphql-tools/utils@8.11.0

## 6.7.4

### Patch Changes

- Updated dependencies
  [[`4fe3d9c0`](https://github.com/ardatan/graphql-tools/commit/4fe3d9c037e9c138bd8a9b04b3977d74eba32c97)]:
  - @graphql-tools/utils@8.10.1

## 6.7.3

### Patch Changes

- Updated dependencies
  [[`2609d71f`](https://github.com/ardatan/graphql-tools/commit/2609d71f7c3a0ef2b381c51d9ce60b0de49f9b27)]:
  - @graphql-tools/utils@8.10.0

## 6.7.2

### Patch Changes

- [#4624](https://github.com/ardatan/graphql-tools/pull/4624)
  [`e3167edc`](https://github.com/ardatan/graphql-tools/commit/e3167edc98172fda88ce2306c10c7d4a23d91d67)
  Thanks [@n1ru4l](https://github.com/n1ru4l)! - Fix CommonJS TypeScript resolution with
  `moduleResolution` `node16` or `nodenext`

- Updated dependencies
  [[`e3167edc`](https://github.com/ardatan/graphql-tools/commit/e3167edc98172fda88ce2306c10c7d4a23d91d67)]:
  - @graphql-tools/utils@8.9.1

## 6.7.1

### Patch Changes

- Updated dependencies [2a3b45e3]
  - @graphql-tools/utils@8.9.0

## 6.7.0

### Minor Changes

- d76a299c: Support TypeScript module resolution.

### Patch Changes

- Updated dependencies [a0abbbcd]
- Updated dependencies [d76a299c]
  - @graphql-tools/utils@8.8.0

## 6.6.18

### Patch Changes

- Updated dependencies [4914970b]
  - @graphql-tools/utils@8.7.0

## 6.6.17

### Patch Changes

- 041c5ba1: Use caret range for the tslib dependency
- Updated dependencies [041c5ba1]
  - @graphql-tools/utils@8.6.13

## 6.6.16

### Patch Changes

- a5386350: fix(import): import dependent interfaces correctly
- Updated dependencies [da7ad43b]
  - @graphql-tools/utils@8.6.12

## 6.6.15

### Patch Changes

- Updated dependencies [c0762ee3]
  - @graphql-tools/utils@8.6.11

## 6.6.14

### Patch Changes

- Updated dependencies [0fc510cb]
  - @graphql-tools/utils@8.6.10

## 6.6.13

### Patch Changes

- Updated dependencies [31a33e2b]
  - @graphql-tools/utils@8.6.9

## 6.6.12

### Patch Changes

- Updated dependencies [cb238877]
  - @graphql-tools/utils@8.6.8

## 6.6.11

### Patch Changes

- Updated dependencies [0bbb1769]
  - @graphql-tools/utils@8.6.7

## 6.6.10

### Patch Changes

- Updated dependencies [904c0847]
  - @graphql-tools/utils@8.6.6

## 6.6.9

### Patch Changes

- Updated dependencies [be2c02d7]
  - @graphql-tools/utils@8.6.5

## 6.6.8

### Patch Changes

- Updated dependencies [d36d530b]
  - @graphql-tools/utils@8.6.4

## 6.6.7

### Patch Changes

- Updated dependencies [3da3d66c]
  - @graphql-tools/utils@8.6.3

## 6.6.6

### Patch Changes

- Updated dependencies [18341363]
  - @graphql-tools/utils@8.6.2

## 6.6.5

### Patch Changes

- Updated dependencies [43a60f93]
- Updated dependencies [20e1058b]
  - @graphql-tools/utils@8.6.1

## 6.6.4

### Patch Changes

- 7c6b28e6: Changes to the documentation regarding processImport
- Updated dependencies [69b316c2]
  - @graphql-tools/utils@8.6.0

## 6.6.3

### Patch Changes

- Updated dependencies [7b5d72c5]
  - @graphql-tools/utils@8.5.5

## 6.6.2

### Patch Changes

- Updated dependencies [51315610]
  - @graphql-tools/utils@8.5.4

## 6.6.1

### Patch Changes

- Updated dependencies [960e178a]
- Updated dependencies [947a3fe0]
  - @graphql-tools/utils@8.5.3

## 6.6.0

### Minor Changes

- 61e00a6d: fix(import): allow import nested fragments

## 6.5.8

### Patch Changes

- Updated dependencies [233e0379]
  - @graphql-tools/utils@8.5.2

## 6.5.7

### Patch Changes

- 4bfb3428: enhance: use ^ for tslib dependency
- Updated dependencies [4bfb3428]
  - @graphql-tools/utils@8.5.1

## 6.5.6

### Patch Changes

- Updated dependencies [ad04dc79]
  - @graphql-tools/utils@8.5.0

## 6.5.5

### Patch Changes

- Updated dependencies [149afddb]
  - @graphql-tools/utils@8.4.0

## 6.5.4

### Patch Changes

- Updated dependencies [58262be7]
  - @graphql-tools/utils@8.3.0

## 6.5.3

### Patch Changes

- 8ffbb600: Remove code causing Maximum call stack size exceeded in @graphql-tools/import package.

## 6.5.2

### Patch Changes

- Updated dependencies [1043219f]
  - @graphql-tools/utils@8.2.5

## 6.5.1

### Patch Changes

- be9fad09: fix(import): add missing dependency

## 6.5.0

### Minor Changes

- 1e90f094: Refactor processImport and export helper functions for parsing GraphQL imports

## 6.4.2

### Patch Changes

- a78fd76c: Schemata containing only imports will now resolve imported type's transitive
  dependencies.

## 6.4.1

### Patch Changes

- 652c21d7: #3327 - Transitive schema definition dependencies are now included in building out the
  full dependency structure.

## 6.4.0

### Minor Changes

- c5b0719c: feat: GraphQL v16 support

## 6.3.1

### Patch Changes

- 77902864: fix(import): handle nested imports correctly

## 6.3.0

### Minor Changes

- 87709f42: processImport() now lets you know all the visited files by passing a map as a fourth
  argument.

## 6.2.6

### Patch Changes

- 5ec2e354: enhance(import): handle duplicate definitions

## 6.2.5

### Patch Changes

- eacf0dc3: Replace fs-extra with native methods

## 6.2.4

### Patch Changes

- 32c3c4f8: feat(import): support specifiedBy builtin directive
- 533d6d53: Bump all packages to allow adjustments
