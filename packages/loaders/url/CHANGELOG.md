# @graphql-tools/url-loader

## 10.2.2

### Patch Changes

- Updated dependencies [[`e48e4ba`](https://github.com/ardatan/graphql-tools/commit/e48e4baa77a7a02a954a46c5e3b3fb201a055534)]:
  - @graphql-tools/utils@13.2.5
  - @graphql-tools/executor-legacy-ws@2.1.2

## 10.2.1

### Patch Changes

- [#8787](https://github.com/ardatan/graphql-tools/pull/8787) [`4fa261f`](https://github.com/ardatan/graphql-tools/commit/4fa261ffb90cfbd25f5f58b2f24483df7f54d0cf) Thanks [@dependabot](https://github.com/apps/dependabot)! - dependencies updates:
    - Updated dependency [`@graphql-tools/executor-graphql-ws@^4.0.5` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-graphql-ws/v/4.0.5) (from `^4.0.3`, in `dependencies`)
    - Updated dependency [`@graphql-tools/executor-http@^4.1.3` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-http/v/4.1.3) (from `^4.1.0`, in `dependencies`)

- [#8787](https://github.com/ardatan/graphql-tools/pull/8787) [`4fa261f`](https://github.com/ardatan/graphql-tools/commit/4fa261ffb90cfbd25f5f58b2f24483df7f54d0cf) Thanks [@dependabot](https://github.com/apps/dependabot)! - Ignore a null or undefined result from a headers function.

## 10.2.0

### Minor Changes

- [#8762](https://github.com/ardatan/graphql-tools/pull/8762) [`5ce2521`](https://github.com/ardatan/graphql-tools/commit/5ce2521c8fab4f93b8d441f818f9197b2943d803) Thanks [@nomadical](https://github.com/nomadical)! - `UrlLoader` accepts default options in its constructor. Their `headers` are merged with the headers
  of each pointer, which win when the same header name is given in both (case-insensitive).
  
  ```ts
  new UrlLoader({ headers: { 'user-agent': 'my-tool/1.0.0' } })
  ```

### Patch Changes

- Updated dependencies [[`6fe72ed`](https://github.com/ardatan/graphql-tools/commit/6fe72ed5bdfa751304ecaa7684ef400c78c15043)]:
  - @graphql-tools/utils@13.2.4
  - @graphql-tools/executor-legacy-ws@2.1.1

## 10.1.0

### Minor Changes

- [#8754](https://github.com/ardatan/graphql-tools/pull/8754) [`e66d9d5`](https://github.com/ardatan/graphql-tools/commit/e66d9d57d3fe32ffc820eee9e2b86a38c2a6e815) Thanks [@dependabot](https://github.com/apps/dependabot)! - Subscriptions and the legacy WebSocket executor now default to `globalThis.WebSocket`. `ws` and `isomorphic-ws` are no longer runtime dependencies. Pass `webSocketImpl` when you need a custom client such as `ws` for Node-only upgrade options.

### Patch Changes

- [#8754](https://github.com/ardatan/graphql-tools/pull/8754) [`e66d9d5`](https://github.com/ardatan/graphql-tools/commit/e66d9d57d3fe32ffc820eee9e2b86a38c2a6e815) Thanks [@dependabot](https://github.com/apps/dependabot)! - dependencies updates:
    - Updated dependency [`@graphql-tools/executor-graphql-ws@^4.0.3` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-graphql-ws/v/4.0.3) (from `^4.0.0`, in `dependencies`)
    - Updated dependency [`@graphql-tools/executor-http@^4.1.0` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-http/v/4.1.0) (from `^4.0.0`, in `dependencies`)
    - Removed dependency [`@types/ws@^8.18.2` ↗︎](https://www.npmjs.com/package/@types/ws/v/8.18.2) (from `dependencies`)
    - Removed dependency [`isomorphic-ws@^5.0.0` ↗︎](https://www.npmjs.com/package/isomorphic-ws/v/5.0.0) (from `dependencies`)
    - Removed dependency [`ws@^8.23.0` ↗︎](https://www.npmjs.com/package/ws/v/8.23.0) (from `dependencies`)
- Updated dependencies [[`e66d9d5`](https://github.com/ardatan/graphql-tools/commit/e66d9d57d3fe32ffc820eee9e2b86a38c2a6e815), [`e66d9d5`](https://github.com/ardatan/graphql-tools/commit/e66d9d57d3fe32ffc820eee9e2b86a38c2a6e815)]:
  - @graphql-tools/executor-legacy-ws@2.1.0

## 10.0.10

### Patch Changes

- [#8662](https://github.com/ardatan/graphql-tools/pull/8662) [`c42bef9`](https://github.com/ardatan/graphql-tools/commit/c42bef9d8c9495f0dcd36e6764e9d8ac6c2f9978) Thanks [@dependabot](https://github.com/apps/dependabot)! - dependencies updates:
    - Updated dependency [`@graphql-tools/executor-graphql-ws@^3.2.1` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-graphql-ws/v/3.2.1) (from `^3.2.0`, in `dependencies`)
    - Updated dependency [`@graphql-tools/executor-http@^3.6.1` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-http/v/3.6.1) (from `^3.6.0`, in `dependencies`)

- [#8673](https://github.com/ardatan/graphql-tools/pull/8673) [`9a3f94f`](https://github.com/ardatan/graphql-tools/commit/9a3f94fa82c3a4cfddc4f7506bd5af6e3249670e) Thanks [@dependabot](https://github.com/apps/dependabot)! - dependencies updates:
    - Updated dependency [`@graphql-tools/executor-http@^3.6.2` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-http/v/3.6.2) (from `^3.6.1`, in `dependencies`)
    - Updated dependency [`@whatwg-node/promise-helpers@^2.0.2` ↗︎](https://www.npmjs.com/package/@whatwg-node/promise-helpers/v/2.0.2) (from `^2.0.1`, in `dependencies`)
    - Updated dependency [`ws@^8.23.0` ↗︎](https://www.npmjs.com/package/ws/v/8.23.0) (from `^8.21.3`, in `dependencies`)

- [#8676](https://github.com/ardatan/graphql-tools/pull/8676) [`e6ac860`](https://github.com/ardatan/graphql-tools/commit/e6ac86049a9b178f50030dc42eb4c94298e92590) Thanks [@dependabot](https://github.com/apps/dependabot)! - dependencies updates:
    - Updated dependency [`@graphql-tools/executor-graphql-ws@^3.2.2` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-graphql-ws/v/3.2.2) (from `^3.2.1`, in `dependencies`)

- [#8691](https://github.com/ardatan/graphql-tools/pull/8691) [`e2fed2e`](https://github.com/ardatan/graphql-tools/commit/e2fed2e2a768f7f95de25f39e807d9b14f657488) Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
    - Updated dependency [`@graphql-tools/executor-graphql-ws@^4.0.0` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-graphql-ws/v/4.0.0) (from `^3.2.2`, in `dependencies`)
    - Updated dependency [`@graphql-tools/executor-http@^4.0.0` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-http/v/4.0.0) (from `^3.6.2`, in `dependencies`)
    - Updated dependency [`@graphql-tools/wrap@^12.0.0` ↗︎](https://www.npmjs.com/package/@graphql-tools/wrap/v/12.0.0) (from `^11.1.1`, in `dependencies`)
- Updated dependencies [[`9a3f94f`](https://github.com/ardatan/graphql-tools/commit/9a3f94fa82c3a4cfddc4f7506bd5af6e3249670e), [`9a3f94f`](https://github.com/ardatan/graphql-tools/commit/9a3f94fa82c3a4cfddc4f7506bd5af6e3249670e)]:
  - @graphql-tools/executor-legacy-ws@2.0.10
  - @graphql-tools/utils@13.2.3

## 10.0.9

### Patch Changes

- [#8645](https://github.com/ardatan/graphql-tools/pull/8645) [`fc64052`](https://github.com/ardatan/graphql-tools/commit/fc64052d49009dee51d87c512a0b37fabb6bd340) Thanks [@dependabot](https://github.com/apps/dependabot)! - dependencies updates:
    - Updated dependency [`@graphql-tools/executor-http@^3.5.1` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-http/v/3.5.1) (from `^3.4.0`, in `dependencies`)

- [#8649](https://github.com/ardatan/graphql-tools/pull/8649) [`8dc92ff`](https://github.com/ardatan/graphql-tools/commit/8dc92fffe292c378d5e7c38988a97f58125f220e) Thanks [@dependabot](https://github.com/apps/dependabot)! - dependencies updates:
    - Updated dependency [`@graphql-tools/executor-http@^3.6.0` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-http/v/3.6.0) (from `^3.5.1`, in `dependencies`)
- Updated dependencies [[`77d599f`](https://github.com/ardatan/graphql-tools/commit/77d599f3f9aea7de2f52eb574c6267d405dcfc24)]:
  - @graphql-tools/utils@13.2.2
  - @graphql-tools/executor-legacy-ws@2.0.9

## 10.0.8

### Patch Changes

- [#8626](https://github.com/ardatan/graphql-tools/pull/8626) [`cc144f6`](https://github.com/ardatan/graphql-tools/commit/cc144f65952233e0e1a5fc8fba56fb79d585bc1d) Thanks [@dependabot](https://github.com/apps/dependabot)! - dependencies updates:
    - Updated dependency [`@whatwg-node/promise-helpers@^2.0.1` ↗︎](https://www.npmjs.com/package/@whatwg-node/promise-helpers/v/2.0.1) (from `^2.0.0`, in `dependencies`)
- Updated dependencies [[`cc144f6`](https://github.com/ardatan/graphql-tools/commit/cc144f65952233e0e1a5fc8fba56fb79d585bc1d), [`03f8963`](https://github.com/ardatan/graphql-tools/commit/03f8963fe2e0db3c75c679c8cf75686577fce05e)]:
  - @graphql-tools/utils@13.2.1
  - @graphql-tools/executor-legacy-ws@2.0.8

## 10.0.7

### Patch Changes

- Updated dependencies [[`6da2904`](https://github.com/ardatan/graphql-tools/commit/6da2904047c9f50309f3c76ce1f5a93f7c846fd3), [`7770067`](https://github.com/ardatan/graphql-tools/commit/7770067cde22f437bf5d4f30f8cf88060a45efda), [`f956bfe`](https://github.com/ardatan/graphql-tools/commit/f956bfee7871fe0ae10b95cb5ca4132739dc08de)]:
  - @graphql-tools/utils@13.2.0
  - @graphql-tools/executor-legacy-ws@2.0.7

## 10.0.6

### Patch Changes

- Updated dependencies [[`7fbc6e7`](https://github.com/ardatan/graphql-tools/commit/7fbc6e7fc4640985e97be21d17c1f6e025e7021f), [`5ceed9d`](https://github.com/ardatan/graphql-tools/commit/5ceed9d16fc776fb5a8ec7b5cf2d585f3a0b082e)]:
  - @graphql-tools/utils@13.1.3
  - @graphql-tools/executor-legacy-ws@2.0.6

## 10.0.5

### Patch Changes

- Updated dependencies [[`501109b`](https://github.com/ardatan/graphql-tools/commit/501109b28b5b679a2f3d28a50cdaecc41624bee7)]:
  - @graphql-tools/utils@13.1.2
  - @graphql-tools/executor-legacy-ws@2.0.5

## 10.0.4

### Patch Changes

- Updated dependencies [[`f87bdf4`](https://github.com/ardatan/graphql-tools/commit/f87bdf4545ad2ce7e59f5e18a852069c804e18b6)]:
  - @graphql-tools/utils@13.1.1
  - @graphql-tools/executor-legacy-ws@2.0.4

## 10.0.3

### Patch Changes

- Updated dependencies [[`4db5750`](https://github.com/ardatan/graphql-tools/commit/4db575007172f9295e82c6d233ebd9c5dae9d6b4)]:
  - @graphql-tools/utils@13.1.0
  - @graphql-tools/executor-legacy-ws@2.0.3

## 10.0.2

### Patch Changes

- Updated dependencies [[`34b740b`](https://github.com/ardatan/graphql-tools/commit/34b740ba11ef58458fd077b12953d9de81221b11)]:
  - @graphql-tools/utils@13.0.2
  - @graphql-tools/executor-legacy-ws@2.0.2

## 10.0.1

### Patch Changes

- Updated dependencies [[`15efe55`](https://github.com/ardatan/graphql-tools/commit/15efe550f6b8d5c2073dc4ef812031397ddf3506)]:
  - @graphql-tools/utils@13.0.1
  - @graphql-tools/executor-legacy-ws@2.0.1

## 10.0.0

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
  - @graphql-tools/executor-legacy-ws@2.0.0
  - @graphql-tools/utils@13.0.0

## 9.1.14

### Patch Changes

- [#8445](https://github.com/ardatan/graphql-tools/pull/8445) [`82457d1`](https://github.com/ardatan/graphql-tools/commit/82457d1f5ba4b4fa7ec475e9cc3713a0b2b139e8) Thanks [@ardatan](https://github.com/ardatan)! - dependencies updates:
    - Updated dependency [`@graphql-tools/executor-legacy-ws@^1.1.38` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-legacy-ws/v/1.1.38) (from `^1.1.37`, in `dependencies`)
    - Updated dependency [`@graphql-tools/utils@^12.0.4` ↗︎](https://www.npmjs.com/package/@graphql-tools/utils/v/12.0.4) (from `^12.0.3`, in `dependencies`)
    - Updated dependency [`@types/ws@^8.18.2` ↗︎](https://www.npmjs.com/package/@types/ws/v/8.18.2) (from `^8.0.0`, in `dependencies`)
- Updated dependencies [[`82457d1`](https://github.com/ardatan/graphql-tools/commit/82457d1f5ba4b4fa7ec475e9cc3713a0b2b139e8), [`98673c3`](https://github.com/ardatan/graphql-tools/commit/98673c3531ce0a1b5f5f89e99b3554da5581418d), [`a75d725`](https://github.com/ardatan/graphql-tools/commit/a75d72530f07f6162b45a5627964188cac4cea8b), [`82457d1`](https://github.com/ardatan/graphql-tools/commit/82457d1f5ba4b4fa7ec475e9cc3713a0b2b139e8)]:
  - @graphql-tools/executor-legacy-ws@1.1.39
  - @graphql-tools/utils@12.1.0

## 9.1.13

### Patch Changes

- [#8485](https://github.com/ardatan/graphql-tools/pull/8485) [`b81e412`](https://github.com/ardatan/graphql-tools/commit/b81e41207d67055b8c034e5fe60e9d0a999ecfce) Thanks [@dependabot](https://github.com/apps/dependabot)! - dependencies updates:
    - Updated dependency [`@types/ws@^8.18.2` ↗︎](https://www.npmjs.com/package/@types/ws/v/8.18.2) (from `^8.0.0`, in `dependencies`)
- Updated dependencies [[`b81e412`](https://github.com/ardatan/graphql-tools/commit/b81e41207d67055b8c034e5fe60e9d0a999ecfce), [`fd95dc9`](https://github.com/ardatan/graphql-tools/commit/fd95dc9c2211ab91d142d58044a80b5f40835b70)]:
  - @graphql-tools/executor-legacy-ws@1.1.38
  - @graphql-tools/utils@12.0.4

## 9.1.12

### Patch Changes

- Updated dependencies [[`19f5b33`](https://github.com/ardatan/graphql-tools/commit/19f5b3373fd7ace0688d19950fc529ce8347952a)]:
  - @graphql-tools/utils@12.0.3
  - @graphql-tools/executor-legacy-ws@1.1.37

## 9.1.11

### Patch Changes

- [#8455](https://github.com/ardatan/graphql-tools/pull/8455) [`e0cce45`](https://github.com/ardatan/graphql-tools/commit/e0cce45f04fcc7c3995b9c5f595c85f3a9ff66d7) Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
    - Updated dependency [`@whatwg-node/fetch@^0.12.0` ↗︎](https://www.npmjs.com/package/@whatwg-node/fetch/v/0.12.0) (from `^0.10.13`, in `dependencies`)

- [#8456](https://github.com/ardatan/graphql-tools/pull/8456) [`b1fbba2`](https://github.com/ardatan/graphql-tools/commit/b1fbba2c52ce6b6d6f0aa92b927654d3eeaa0a8d) Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
    - Updated dependency [`@whatwg-node/promise-helpers@^2.0.0` ↗︎](https://www.npmjs.com/package/@whatwg-node/promise-helpers/v/2.0.0) (from `^1.0.0`, in `dependencies`)

- [#8459](https://github.com/ardatan/graphql-tools/pull/8459) [`724cf60`](https://github.com/ardatan/graphql-tools/commit/724cf60dc2484248b63fbf37cd72e7ae612a21c4) Thanks [@dependabot](https://github.com/apps/dependabot)! - dependencies updates:
    - Updated dependency [`sync-fetch@0.7.1` ↗︎](https://www.npmjs.com/package/sync-fetch/v/0.7.1) (from `0.6.0`, in `dependencies`)
- Updated dependencies [[`b1fbba2`](https://github.com/ardatan/graphql-tools/commit/b1fbba2c52ce6b6d6f0aa92b927654d3eeaa0a8d), [`c2f226e`](https://github.com/ardatan/graphql-tools/commit/c2f226e6f68236be9e4a577f29faeaa92547458b), [`20d36a5`](https://github.com/ardatan/graphql-tools/commit/20d36a5c6eb8fd5524420988e01a48618c450d70)]:
  - @graphql-tools/utils@12.0.2
  - @graphql-tools/executor-legacy-ws@1.1.36

## 9.1.10

### Patch Changes

- [#8434](https://github.com/ardatan/graphql-tools/pull/8434) [`77bbaec`](https://github.com/ardatan/graphql-tools/commit/77bbaec99435d148635d61e73077404b5d5575b2) Thanks [@dependabot](https://github.com/apps/dependabot)! - dependencies updates:
    - Updated dependency [`@graphql-tools/executor-graphql-ws@^3.2.0` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-graphql-ws/v/3.2.0) (from `^3.1.4`, in `dependencies`)
    - Updated dependency [`@graphql-tools/executor-http@^3.4.0` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-http/v/3.4.0) (from `^3.3.0`, in `dependencies`)

## 9.1.9

### Patch Changes

- [#8426](https://github.com/ardatan/graphql-tools/pull/8426) [`3831a06`](https://github.com/ardatan/graphql-tools/commit/3831a0661514c91d99971052f983552556880402) Thanks [@ardatan](https://github.com/ardatan)! - **Security:** Enable TLS certificate validation by default for legacy GraphQL WebSocket (`graphql-ws` protocol) connections over `wss://`.
  
  `buildWSLegacyExecutor()` previously hardcoded `rejectUnauthorized: false`, so Node.js clients accepted any certificate (including self-signed or attacker-controlled ones). Credentials in `connectionParams` / `headers` and subscription payloads could be exposed to a network MITM. This addresses [GHSA-6fw5-9hq8-w87g](https://github.com/ardatan/graphql-tools/security/advisories/GHSA-6fw5-9hq8-w87g) (CWE-295).
  
  ### Corrected behavior
  - Default is now `rejectUnauthorized: true` (Node TLS verifies the peer certificate), matching secure-by-default expectations.
  - Connections to endpoints with untrusted/self-signed certificates will fail unless you opt out.
  
  ### Opt-out (trusted / local self-signed only)
  
  ```ts
  buildWSLegacyExecutor(url, WebSocket, {
    rejectUnauthorized: false,
    connectionParams: { /* ... */ },
  })
  ```
  
  Or via `UrlLoader` / `LoadFromUrlOptions` when `subscriptionsProtocol` is `LEGACY_WS`:
  
  ```ts
  {
    subscriptionsProtocol: SubscriptionProtocol.LEGACY_WS,
    rejectUnauthorized: false,
  }
  ```
  
  Browser WebSocket clients were never affected by this flag (browsers always validate certificates).
- Updated dependencies [[`3831a06`](https://github.com/ardatan/graphql-tools/commit/3831a0661514c91d99971052f983552556880402)]:
  - @graphql-tools/executor-legacy-ws@1.1.35

## 9.1.8

### Patch Changes

- Updated dependencies [[`60db079`](https://github.com/ardatan/graphql-tools/commit/60db079ef847a3a6cfad6053fee2c8f4021b43aa), [`57e316d`](https://github.com/ardatan/graphql-tools/commit/57e316d1ee21668761d6b8ad7692e494db8ffab4), [`1c1c5a0`](https://github.com/ardatan/graphql-tools/commit/1c1c5a02931d3e444401beef6d6765054d29369d), [`1c1c5a0`](https://github.com/ardatan/graphql-tools/commit/1c1c5a02931d3e444401beef6d6765054d29369d), [`0b9529f`](https://github.com/ardatan/graphql-tools/commit/0b9529f1988fd36186a7c106a6efe0356f1b7f2e)]:
  - @graphql-tools/utils@12.0.1
  - @graphql-tools/executor-legacy-ws@1.1.34

## 9.1.7

### Patch Changes

- [#8353](https://github.com/ardatan/graphql-tools/pull/8353)
  [`755d699`](https://github.com/ardatan/graphql-tools/commit/755d6996b1de9db635f9c59e64cc94f3ad38c448)
  Thanks [@dependabot](https://github.com/apps/dependabot)! - dependencies updates:
  - Updated dependency [`ws@^8.21.2` ↗︎](https://www.npmjs.com/package/ws/v/8.21.2) (from `^8.21.1`,
    in `dependencies`)

- [#8358](https://github.com/ardatan/graphql-tools/pull/8358)
  [`07cd760`](https://github.com/ardatan/graphql-tools/commit/07cd76013c21f5883905e27d0f2ba97b395e3749)
  Thanks [@dependabot](https://github.com/apps/dependabot)! - dependencies updates:
  - Updated dependency [`ws@^8.21.3` ↗︎](https://www.npmjs.com/package/ws/v/8.21.3) (from `^8.21.2`,
    in `dependencies`)
- Updated dependencies
  [[`755d699`](https://github.com/ardatan/graphql-tools/commit/755d6996b1de9db635f9c59e64cc94f3ad38c448),
  [`07cd760`](https://github.com/ardatan/graphql-tools/commit/07cd76013c21f5883905e27d0f2ba97b395e3749),
  [`2273c21`](https://github.com/ardatan/graphql-tools/commit/2273c21960fa12b59f7793c01ee024b1cef002e6)]:
  - @graphql-tools/executor-legacy-ws@1.1.33
  - @graphql-tools/utils@12.0.0

## 9.1.6

### Patch Changes

- Updated dependencies
  [[`e90719b`](https://github.com/ardatan/graphql-tools/commit/e90719baf08bf1aa7b372759dd197ac27e71dc64)]:
  - @graphql-tools/utils@11.2.2
  - @graphql-tools/executor-legacy-ws@1.1.32

## 9.1.5

### Patch Changes

- Updated dependencies
  [[`615c1a2`](https://github.com/ardatan/graphql-tools/commit/615c1a27f2a379eac74127815effc8e062bdc47c)]:
  - @graphql-tools/utils@11.2.1
  - @graphql-tools/executor-legacy-ws@1.1.31

## 9.1.4

### Patch Changes

- Updated dependencies
  [[`2609c94`](https://github.com/ardatan/graphql-tools/commit/2609c94954bff598f0d38aac629a2ec955adbc44)]:
  - @graphql-tools/utils@11.2.0
  - @graphql-tools/executor-legacy-ws@1.1.30

## 9.1.3

### Patch Changes

- Updated dependencies
  [[`981d461`](https://github.com/ardatan/graphql-tools/commit/981d4618e16c2697a19c96b55d5f84186079f63d)]:
  - @graphql-tools/utils@11.1.1
  - @graphql-tools/executor-legacy-ws@1.1.29

## 9.1.2

### Patch Changes

- Updated dependencies
  [[`a4b7dce`](https://github.com/ardatan/graphql-tools/commit/a4b7dceaeec9561bf77b8a0804774b604b97b060)]:
  - @graphql-tools/utils@11.1.0
  - @graphql-tools/executor-legacy-ws@1.1.28

## 9.1.1

### Patch Changes

- Updated dependencies
  [[`ae36a0e`](https://github.com/ardatan/graphql-tools/commit/ae36a0ebc2464665d5be13d167485bf173d96313)]:
  - @graphql-tools/utils@11.0.1
  - @graphql-tools/executor-legacy-ws@1.1.27

## 9.1.0

### Minor Changes

- [#8103](https://github.com/ardatan/graphql-tools/pull/8103)
  [`db8cde4`](https://github.com/ardatan/graphql-tools/commit/db8cde4bf8d5cb404634655763f55c3b76e89da5)
  Thanks [@ardatan](https://github.com/ardatan)! - Bump HTTP Executor that introduces
  `exposeHTTPDetailsInExtensions` option

  ```ts
  import { parse } from 'graphql'
  import { UrlLoader } from '@graphql-tools/url-loader'

  const loader = new UrlLoader()
  const executor = loader.getExecutorAsync('http://localhost:4000/graphql', {
    exposeHTTPDetailsInExtensions: true
  })

  const result = await executor({
    document: parse(/* GraphQL */ `
      query {
        hello
      }
    `)
  })

  console.log(result)
  ```

  ```json
  {
    "data": {
      "hello": "Hello world!"
    },
    "extensions": {
      "request": {
        "method": "POST",
        "body": "{\"query\":\"query { hello }\"}",
        "headers": {
          "content-type": "application/json"
        }
      },
      "response": {
        "status": 200,
        "statusText": "OK",
        "headers": {
          "content-type": "application/json"
        },
        "body": { "data": { "hello": "Hello world!" } }
      }
    }
  }
  ```

### Patch Changes

- [#8072](https://github.com/ardatan/graphql-tools/pull/8072)
  [`f91433a`](https://github.com/ardatan/graphql-tools/commit/f91433a94c88a14a286833354f23f45b7bcbe06c)
  Thanks [@dependabot](https://github.com/apps/dependabot)! - dependencies updates:
  - Updated dependency [`ws@^8.20.0` ↗︎](https://www.npmjs.com/package/ws/v/8.20.0) (from `^8.19.0`,
    in `dependencies`)

- [#8096](https://github.com/ardatan/graphql-tools/pull/8096)
  [`c079c3c`](https://github.com/ardatan/graphql-tools/commit/c079c3cc5f14618e16f5b56b7996bb064b564d4e)
  Thanks [@dependabot](https://github.com/apps/dependabot)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/executor-http@^3.1.4` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-http/v/3.1.4)
    (from `^3.1.0`, in `dependencies`)

- [#8097](https://github.com/ardatan/graphql-tools/pull/8097)
  [`688af53`](https://github.com/ardatan/graphql-tools/commit/688af53502c9db48659e82d8499f850d85c9b696)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/executor-http@^3.1.4` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-http/v/3.1.4)
    (from `^3.1.0`, in `dependencies`)

- [#8103](https://github.com/ardatan/graphql-tools/pull/8103)
  [`db8cde4`](https://github.com/ardatan/graphql-tools/commit/db8cde4bf8d5cb404634655763f55c3b76e89da5)
  Thanks [@ardatan](https://github.com/ardatan)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/executor-http@^3.2.1` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-http/v/3.2.1)
    (from `^3.1.4`, in `dependencies`)
- Updated dependencies
  [[`f91433a`](https://github.com/ardatan/graphql-tools/commit/f91433a94c88a14a286833354f23f45b7bcbe06c)]:
  - @graphql-tools/executor-legacy-ws@1.1.26

## 9.0.7

### Patch Changes

- [#7840](https://github.com/ardatan/graphql-tools/pull/7840)
  [`26e2a54`](https://github.com/ardatan/graphql-tools/commit/26e2a54a57ee3309aac5c301cd7c65f7c691c92a)
  Thanks [@dependabot](https://github.com/apps/dependabot)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/executor-graphql-ws@^3.1.4` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-graphql-ws/v/3.1.4)
    (from `^3.1.2`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/executor-http@^3.1.0` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-http/v/3.1.0)
    (from `^3.0.6`, in `dependencies`)

## 9.0.6

### Patch Changes

- [#7830](https://github.com/ardatan/graphql-tools/pull/7830)
  [`cde5b37`](https://github.com/ardatan/graphql-tools/commit/cde5b375d8656d73b96e08a3291b8fffe8d31972)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency [`sync-fetch@0.6.0` ↗︎](https://www.npmjs.com/package/sync-fetch/v/0.6.0)
    (from `0.6.0-2`, in `dependencies`)

- [#7834](https://github.com/ardatan/graphql-tools/pull/7834)
  [`f794c47`](https://github.com/ardatan/graphql-tools/commit/f794c47eeff46d97918bc0b92695934ffdd7012d)
  Thanks [@dependabot](https://github.com/apps/dependabot)! - dependencies updates:
  - Updated dependency [`ws@^8.19.0` ↗︎](https://www.npmjs.com/package/ws/v/8.19.0) (from `^8.17.1`,
    in `dependencies`)

- [`753f648`](https://github.com/ardatan/graphql-tools/commit/753f64835cc039d37e8e9b264af01b1e2a130cba)
  Thanks [@ardatan](https://github.com/ardatan)! - Fix GraphQL v15 support

- Updated dependencies
  [[`f794c47`](https://github.com/ardatan/graphql-tools/commit/f794c47eeff46d97918bc0b92695934ffdd7012d),
  [`6f3776c`](https://github.com/ardatan/graphql-tools/commit/6f3776c06e80aa6b793be9742e9b2453f8746276)]:
  - @graphql-tools/executor-legacy-ws@1.1.25
  - @graphql-tools/utils@11.0.0

## 9.0.5

### Patch Changes

- Updated dependencies
  [[`2118a80`](https://github.com/ardatan/graphql-tools/commit/2118a80e2658076745ef314fc10e2030d7148394)]:
  - @graphql-tools/utils@10.11.0
  - @graphql-tools/executor-legacy-ws@1.1.24

## 9.0.4

### Patch Changes

- Updated dependencies
  [[`2fe123a`](https://github.com/ardatan/graphql-tools/commit/2fe123aedaa9f996cd30bbffa43dcba864c13bc9)]:
  - @graphql-tools/utils@10.10.3
  - @graphql-tools/executor-legacy-ws@1.1.23

## 9.0.3

### Patch Changes

- Updated dependencies
  [[`dddc5f6`](https://github.com/ardatan/graphql-tools/commit/dddc5f6cc5fa3208dc14a850e25a183b797a5f71)]:
  - @graphql-tools/utils@10.10.2
  - @graphql-tools/executor-legacy-ws@1.1.22

## 9.0.2

### Patch Changes

- Updated dependencies
  [[`fbb58b5`](https://github.com/ardatan/graphql-tools/commit/fbb58b51c4993ba9680ce6c2ef7203ab3a142713)]:
  - @graphql-tools/utils@10.10.1
  - @graphql-tools/executor-legacy-ws@1.1.21

## 9.0.1

### Patch Changes

- Updated dependencies
  [[`fd105f4`](https://github.com/ardatan/graphql-tools/commit/fd105f4e3a81a32050b5a104d1040ffbb86c6ff5),
  [`fded91e`](https://github.com/ardatan/graphql-tools/commit/fded91e34c19cabdcca1bc49146fda1b8fd5661c),
  [`3b99a9b`](https://github.com/ardatan/graphql-tools/commit/3b99a9b6c6f190b2108dc6571bb64a7c3319edd6)]:
  - @graphql-tools/utils@10.10.0
  - @graphql-tools/executor-legacy-ws@1.1.20

## 9.0.0

### Major Changes

- [`dde8495`](https://github.com/ardatan/graphql-tools/commit/dde84954e74cb853077bcf78e41859221606304e)
  Thanks [@ardatan](https://github.com/ardatan)! - Drop Node 18 support

## 8.0.33

### Patch Changes

- Updated dependencies
  [[`32d0457`](https://github.com/ardatan/graphql-tools/commit/32d0457f3fae53b408bd8de459bf4541fcc14a23)]:
  - @graphql-tools/utils@10.9.1
  - @graphql-tools/executor-legacy-ws@1.1.19

## 8.0.32

### Patch Changes

- Updated dependencies
  [[`22af985`](https://github.com/ardatan/graphql-tools/commit/22af98581e983079ec7e53677b905d3d03117524),
  [`53db005`](https://github.com/ardatan/graphql-tools/commit/53db00540c2549748afdeeb65bb45a6c45ce57d3)]:
  - @graphql-tools/utils@10.9.0
  - @graphql-tools/executor-legacy-ws@1.1.18

## 8.0.31

### Patch Changes

- Updated dependencies
  [[`d123e26`](https://github.com/ardatan/graphql-tools/commit/d123e26b30b4febbbe1780bd32773b60e614dbf0)]:
  - @graphql-tools/utils@10.8.6
  - @graphql-tools/executor-legacy-ws@1.1.17

## 8.0.30

### Patch Changes

- Updated dependencies
  [[`90a717e`](https://github.com/ardatan/graphql-tools/commit/90a717e35a7e4e51da4fe747cb73544f24698fb7),
  [`26518de`](https://github.com/ardatan/graphql-tools/commit/26518debfcb668e8feb5fb146271a13da92b778a)]:
  - @graphql-tools/utils@10.8.5
  - @graphql-tools/executor-legacy-ws@1.1.16

## 8.0.29

### Patch Changes

- Updated dependencies
  [[`155944b`](https://github.com/ardatan/graphql-tools/commit/155944b11e7ff1d8816ba3e9a4e4aa035c81f645)]:
  - @graphql-tools/utils@10.8.4
  - @graphql-tools/executor-legacy-ws@1.1.15

## 8.0.28

### Patch Changes

- [#6971](https://github.com/ardatan/graphql-tools/pull/6971)
  [`4a2eb14`](https://github.com/ardatan/graphql-tools/commit/4a2eb14d0e3394d3dfbb3d83856500c5fb548285)
  Thanks [@ardatan](https://github.com/ardatan)! - dependencies updates:
  - Added dependency
    [`@whatwg-node/promise-helpers@^1.0.0` ↗︎](https://www.npmjs.com/package/@whatwg-node/promise-helpers/v/1.0.0)
    (to `dependencies`)
- Updated dependencies
  [[`4a2eb14`](https://github.com/ardatan/graphql-tools/commit/4a2eb14d0e3394d3dfbb3d83856500c5fb548285)]:
  - @graphql-tools/utils@10.8.3
  - @graphql-tools/executor-legacy-ws@1.1.14

## 8.0.27

### Patch Changes

- Updated dependencies
  [[`3547bba`](https://github.com/ardatan/graphql-tools/commit/3547bbadd3ad4fa01a950fd685345f7c9c934e2f)]:
  - @graphql-tools/utils@10.8.2
  - @graphql-tools/executor-legacy-ws@1.1.13

## 8.0.26

### Patch Changes

- Updated dependencies
  [[`651a5dc`](https://github.com/ardatan/graphql-tools/commit/651a5dccb466b04f7fd16561cd264acd306e0711)]:
  - @graphql-tools/utils@10.8.1
  - @graphql-tools/executor-legacy-ws@1.1.12

## 8.0.25

### Patch Changes

- [#6921](https://github.com/ardatan/graphql-tools/pull/6921)
  [`357b2ee`](https://github.com/ardatan/graphql-tools/commit/357b2ee6eef5e1f3b2b067728e9b167b1c2f82e5)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/executor-graphql-ws@^2.0.1` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-graphql-ws/v/2.0.1)
    (from `^1.3.2`, in `dependencies`)
  - Removed dependency
    [`value-or-promise@^1.0.11` ↗︎](https://www.npmjs.com/package/value-or-promise/v/1.0.11) (from
    `dependencies`)
- Updated dependencies
  [[`0a3e193`](https://github.com/ardatan/graphql-tools/commit/0a3e193e1ed70bd744375bfb4a10e515ecf59019),
  [`357b2ee`](https://github.com/ardatan/graphql-tools/commit/357b2ee6eef5e1f3b2b067728e9b167b1c2f82e5)]:
  - @graphql-tools/utils@10.8.0
  - @graphql-tools/executor-legacy-ws@1.1.11

## 8.0.24

### Patch Changes

- [#6831](https://github.com/ardatan/graphql-tools/pull/6831)
  [`c59403d`](https://github.com/ardatan/graphql-tools/commit/c59403dedc2a5435452c9a3556f4846df6dee392)
  Thanks [@ardatan](https://github.com/ardatan)! - dependencies updates:
  - Added dependency [`sync-fetch@0.6.0-2` ↗︎](https://www.npmjs.com/package/sync-fetch/v/0.6.0) (to
    `dependencies`)
  - Removed dependency
    [`@ardatan/sync-fetch@^0.0.1` ↗︎](https://www.npmjs.com/package/@ardatan/sync-fetch/v/0.0.1)
    (from `dependencies`)

## 8.0.23

### Patch Changes

- Updated dependencies
  [[`53bb601`](https://github.com/ardatan/graphql-tools/commit/53bb60104782738f51a2c2de42d6da7aba191537),
  [`53bb601`](https://github.com/ardatan/graphql-tools/commit/53bb60104782738f51a2c2de42d6da7aba191537)]:
  - @graphql-tools/utils@10.7.2
  - @graphql-tools/executor-legacy-ws@1.1.10

## 8.0.22

### Patch Changes

- Updated dependencies
  [[`4912f19`](https://github.com/ardatan/graphql-tools/commit/4912f19b290a06c603b00e268d49abebddc3fd6d)]:
  - @graphql-tools/utils@10.7.1
  - @graphql-tools/executor-legacy-ws@1.1.9

## 8.0.21

### Patch Changes

- Updated dependencies
  [[`2c70d27`](https://github.com/ardatan/graphql-tools/commit/2c70d276c510be18f7ce9e966c4653ff3c9b2641)]:
  - @graphql-tools/utils@10.7.0
  - @graphql-tools/executor-legacy-ws@1.1.8

## 8.0.20

### Patch Changes

- Updated dependencies
  [[`6a8123b`](https://github.com/ardatan/graphql-tools/commit/6a8123be34d3270e4e6a628c7b4ef35fa66f52a1)]:
  - @graphql-tools/utils@10.6.4
  - @graphql-tools/executor-legacy-ws@1.1.7

## 8.0.19

### Patch Changes

- Updated dependencies
  [[`020b9e4`](https://github.com/ardatan/graphql-tools/commit/020b9e47b51f9847bf915de5faefe09dc04d9612)]:
  - @graphql-tools/utils@10.6.3
  - @graphql-tools/executor-legacy-ws@1.1.6

## 8.0.18

### Patch Changes

- [#6662](https://github.com/ardatan/graphql-tools/pull/6662)
  [`696a0d5`](https://github.com/ardatan/graphql-tools/commit/696a0d5ac9232baebe730226fe9ea9d6e3b98679)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/executor-legacy-ws@^1.1.4` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-legacy-ws/v/1.1.4)
    (from `^1.1.3`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/utils@^10.6.1` ↗︎](https://www.npmjs.com/package/@graphql-tools/utils/v/10.6.1)
    (from `^10.6.0`, in `dependencies`)
- Updated dependencies
  [[`696a0d5`](https://github.com/ardatan/graphql-tools/commit/696a0d5ac9232baebe730226fe9ea9d6e3b98679),
  [`1b24656`](https://github.com/ardatan/graphql-tools/commit/1b24656d3d13274820e52bede56991b0c54e8060)]:
  - @graphql-tools/executor-legacy-ws@1.1.5
  - @graphql-tools/utils@10.6.2

## 8.0.17

### Patch Changes

- Updated dependencies
  [[`1e02935`](https://github.com/ardatan/graphql-tools/commit/1e0293562961fb12b267235e5aa6d0e83d0e7d0f)]:
  - @graphql-tools/utils@10.6.1
  - @graphql-tools/executor-legacy-ws@1.1.4

## 8.0.16

### Patch Changes

- Updated dependencies
  [[`414e404`](https://github.com/ardatan/graphql-tools/commit/414e404a06478ea8ddd1065bd765de14af0f6c43)]:
  - @graphql-tools/utils@10.6.0
  - @graphql-tools/executor-legacy-ws@1.1.3

## 8.0.15

### Patch Changes

- Updated dependencies
  [[`dc5043b`](https://github.com/ardatan/graphql-tools/commit/dc5043bb7c9afaca907c242eb6bf65e8019d79c4)]:
  - @graphql-tools/utils@10.5.6
  - @graphql-tools/executor-graphql-ws@1.3.2
  - @graphql-tools/executor-http@1.1.9
  - @graphql-tools/executor-legacy-ws@1.1.2
  - @graphql-tools/wrap@10.0.16

## 8.0.14

### Patch Changes

- [#6663](https://github.com/ardatan/graphql-tools/pull/6663)
  [`d06afe3`](https://github.com/ardatan/graphql-tools/commit/d06afe3065edb15f4c58c1c155a230d8d542669f)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@whatwg-node/fetch@^0.10.0` ↗︎](https://www.npmjs.com/package/@whatwg-node/fetch/v/0.10.0)
    (from `^0.9.0`, in `dependencies`)
- Updated dependencies
  [[`d06afe3`](https://github.com/ardatan/graphql-tools/commit/d06afe3065edb15f4c58c1c155a230d8d542669f),
  [`04d5cd7`](https://github.com/ardatan/graphql-tools/commit/04d5cd785be759f0327586a75b9a6ef70cbacf95)]:
  - @graphql-tools/executor-http@1.1.8

## 8.0.13

### Patch Changes

- Updated dependencies []:
  - @graphql-tools/wrap@10.0.15

## 8.0.12

### Patch Changes

- Updated dependencies []:
  - @graphql-tools/wrap@10.0.14

## 8.0.11

### Patch Changes

- Updated dependencies []:
  - @graphql-tools/wrap@10.0.13

## 8.0.10

### Patch Changes

- [#6625](https://github.com/ardatan/graphql-tools/pull/6625)
  [`218422e`](https://github.com/ardatan/graphql-tools/commit/218422e9b93e9ea461043686907b18076bfaccc2)
  Thanks [@hainenber](https://github.com/hainenber)! - remove unused @graphql-tools/delegate from
  @graphql-tools/url-loader

## 8.0.9

### Patch Changes

- Updated dependencies
  [[`f470f49`](https://github.com/ardatan/graphql-tools/commit/f470f49f7d8445801a2983f14532124588f9f59e)]:
  - @graphql-tools/delegate@10.0.28
  - @graphql-tools/wrap@10.0.12

## 8.0.8

### Patch Changes

- Updated dependencies
  [[`180f3f0`](https://github.com/ardatan/graphql-tools/commit/180f3f0c8362613eb3013ff12f2d5405cd987903)]:
  - @graphql-tools/delegate@10.0.27
  - @graphql-tools/wrap@10.0.11

## 8.0.7

### Patch Changes

- Updated dependencies
  [[`8effad4`](https://github.com/ardatan/graphql-tools/commit/8effad4ffb9be1bca098b8cb6ce41b84ac7d9b6b)]:
  - @graphql-tools/delegate@10.0.26
  - @graphql-tools/wrap@10.0.10

## 8.0.6

### Patch Changes

- Updated dependencies
  [[`8a16b01`](https://github.com/ardatan/graphql-tools/commit/8a16b01296457bdcfbb111e02b6f6569ef8b04aa)]:
  - @graphql-tools/delegate@10.0.25
  - @graphql-tools/wrap@10.0.9

## 8.0.5

### Patch Changes

- Updated dependencies
  [[`4cdb462`](https://github.com/ardatan/graphql-tools/commit/4cdb46248774f2d5ae2757d40e1d55e83d7413b3)]:
  - @graphql-tools/delegate@10.0.24
  - @graphql-tools/wrap@10.0.8

## 8.0.4

### Patch Changes

- Updated dependencies
  [[`7e2938d`](https://github.com/ardatan/graphql-tools/commit/7e2938d45c6d0a6eb6b18b89f9f80e9b5b5c08db)]:
  - @graphql-tools/delegate@10.0.23
  - @graphql-tools/wrap@10.0.7

## 8.0.3

### Patch Changes

- Updated dependencies
  [[`cf2ce5e`](https://github.com/ardatan/graphql-tools/commit/cf2ce5ed4773087cc324599f2812f4fb91398b21)]:
  - @graphql-tools/utils@10.5.5
  - @graphql-tools/delegate@10.0.22
  - @graphql-tools/executor-graphql-ws@1.3.1
  - @graphql-tools/executor-http@1.1.7
  - @graphql-tools/executor-legacy-ws@1.1.1
  - @graphql-tools/wrap@10.0.6

## 8.0.2

### Patch Changes

- [#5913](https://github.com/ardatan/graphql-tools/pull/5913)
  [`83c0af0`](https://github.com/ardatan/graphql-tools/commit/83c0af0713ff2ce55ccfb97a1810ecfecfeab703)
  Thanks [@enisdenjo](https://github.com/enisdenjo)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/delegate@^10.0.3` ↗︎](https://www.npmjs.com/package/@graphql-tools/delegate/v/10.0.3)
    (from `^10.0.0`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/executor-http@^1.0.8` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-http/v/1.0.8)
    (from `^1.0.5`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/utils@^10.0.13` ↗︎](https://www.npmjs.com/package/@graphql-tools/utils/v/10.0.13)
    (from `^10.0.0`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/wrap@^10.0.1` ↗︎](https://www.npmjs.com/package/@graphql-tools/wrap/v/10.0.1)
    (from `^10.0.0`, in `dependencies`)
- Updated dependencies
  [[`83c0af0`](https://github.com/ardatan/graphql-tools/commit/83c0af0713ff2ce55ccfb97a1810ecfecfeab703),
  [`83c0af0`](https://github.com/ardatan/graphql-tools/commit/83c0af0713ff2ce55ccfb97a1810ecfecfeab703),
  [`83c0af0`](https://github.com/ardatan/graphql-tools/commit/83c0af0713ff2ce55ccfb97a1810ecfecfeab703),
  [`83c0af0`](https://github.com/ardatan/graphql-tools/commit/83c0af0713ff2ce55ccfb97a1810ecfecfeab703),
  [`83c0af0`](https://github.com/ardatan/graphql-tools/commit/83c0af0713ff2ce55ccfb97a1810ecfecfeab703),
  [`83c0af0`](https://github.com/ardatan/graphql-tools/commit/83c0af0713ff2ce55ccfb97a1810ecfecfeab703)]:
  - @graphql-tools/delegate@10.0.4
  - @graphql-tools/executor-graphql-ws@1.1.2
  - @graphql-tools/executor-http@1.0.9
  - @graphql-tools/executor-legacy-ws@1.0.6
  - @graphql-tools/wrap@10.0.2

## 8.0.1

### Patch Changes

- [`a4463d3`](https://github.com/ardatan/graphql-tools/commit/a4463d3607f33b176828bc48b6895adf3120aeec)
  Thanks [@ardatan](https://github.com/ardatan)! - Remove headers from extensions in the GraphQL
  request

- Updated dependencies
  [[`a4463d3`](https://github.com/ardatan/graphql-tools/commit/a4463d3607f33b176828bc48b6895adf3120aeec)]:
  - @graphql-tools/executor-http@1.0.5

## 8.0.0

### Major Changes

- [#5274](https://github.com/ardatan/graphql-tools/pull/5274)
  [`944a68e8`](https://github.com/ardatan/graphql-tools/commit/944a68e8becf9c86b4c97fd17c372d98a285b955)
  Thanks [@ardatan](https://github.com/ardatan)! - Drop Node 14 support. Require Node.js `>= 16`

### Patch Changes

- [#5274](https://github.com/ardatan/graphql-tools/pull/5274)
  [`944a68e8`](https://github.com/ardatan/graphql-tools/commit/944a68e8becf9c86b4c97fd17c372d98a285b955)
  Thanks [@ardatan](https://github.com/ardatan)! - dependencies updates:
  - Updated dependency
    [`@whatwg-node/fetch@^0.9.0` ↗︎](https://www.npmjs.com/package/@whatwg-node/fetch/v/0.9.0) (from
    `^0.8.0`, in `dependencies`)
- Updated dependencies
  [[`3a870139`](https://github.com/ardatan/graphql-tools/commit/3a870139e13236f3ecc744666dd1c6fdb9f6be59),
  [`853db708`](https://github.com/ardatan/graphql-tools/commit/853db70824fc86350a61bae415b7965fa2c06355),
  [`944a68e8`](https://github.com/ardatan/graphql-tools/commit/944a68e8becf9c86b4c97fd17c372d98a285b955),
  [`8fba6cc1`](https://github.com/ardatan/graphql-tools/commit/8fba6cc1876e914d587f5b253332aaedbcaa65e6),
  [`944a68e8`](https://github.com/ardatan/graphql-tools/commit/944a68e8becf9c86b4c97fd17c372d98a285b955),
  [`944a68e8`](https://github.com/ardatan/graphql-tools/commit/944a68e8becf9c86b4c97fd17c372d98a285b955),
  [`944a68e8`](https://github.com/ardatan/graphql-tools/commit/944a68e8becf9c86b4c97fd17c372d98a285b955)]:
  - @graphql-tools/executor-graphql-ws@1.0.0
  - @graphql-tools/executor-http@1.0.0
  - @graphql-tools/delegate@10.0.0
  - @graphql-tools/utils@10.0.0
  - @graphql-tools/wrap@10.0.0
  - @graphql-tools/executor-legacy-ws@1.0.0

## 7.17.18

### Patch Changes

- Updated dependencies
  [[`1c95368a`](https://github.com/ardatan/graphql-tools/commit/1c95368aea868be537d956ba5e994cde58dfee41)]:
  - @graphql-tools/executor-graphql-ws@0.0.14
  - @graphql-tools/executor-legacy-ws@0.0.11
  - @graphql-tools/wrap@9.4.2
  - @graphql-tools/delegate@9.0.31

## 7.17.17

### Patch Changes

- [#5151](https://github.com/ardatan/graphql-tools/pull/5151)
  [`07589ae9`](https://github.com/ardatan/graphql-tools/commit/07589ae97499a4668b0bd24caa1e52ef8fcfd0e5)
  Thanks [@ardatan](https://github.com/ardatan)! - Do not accept incompatible protocols conflicting
  other loaders like `github:`

## 7.17.16

### Patch Changes

- [`58414b26`](https://github.com/ardatan/graphql-tools/commit/58414b2606c13c77f2d3a3015b9931c587272b6b)
  Thanks [@ardatan](https://github.com/ardatan)! - Suppress dynamic import warnings from webpack

## 7.17.15

### Patch Changes

- Updated dependencies
  [[`828fbf93`](https://github.com/ardatan/graphql-tools/commit/828fbf93ff317d00577c9a94402736bac5f4be39),
  [`828fbf93`](https://github.com/ardatan/graphql-tools/commit/828fbf93ff317d00577c9a94402736bac5f4be39),
  [`c8d5e0df`](https://github.com/ardatan/graphql-tools/commit/c8d5e0dfccdfc40d2a586650b56c124f3e4c5d42)]:
  - @graphql-tools/executor-graphql-ws@0.0.13
  - @graphql-tools/executor-legacy-ws@0.0.10
  - @graphql-tools/wrap@9.4.1
  - @graphql-tools/delegate@9.0.30

## 7.17.14

### Patch Changes

- Updated dependencies
  [[`a5073e85`](https://github.com/ardatan/graphql-tools/commit/a5073e85124fa90db9dda606ed70a4a560d95737)]:
  - @graphql-tools/executor-graphql-ws@0.0.12
  - @graphql-tools/wrap@9.3.8

## 7.17.13

### Patch Changes

- Updated dependencies
  [[`30bd4d0c`](https://github.com/ardatan/graphql-tools/commit/30bd4d0c10f59147faba925dc0941c731b0532a9),
  [`1298727c`](https://github.com/ardatan/graphql-tools/commit/1298727c629b4d535b023dcf920639ae43571692),
  [`1298727c`](https://github.com/ardatan/graphql-tools/commit/1298727c629b4d535b023dcf920639ae43571692)]:
  - @graphql-tools/delegate@9.0.27
  - @graphql-tools/executor-graphql-ws@0.0.11
  - @graphql-tools/executor-legacy-ws@0.0.9
  - @graphql-tools/wrap@9.3.6

## 7.17.12

### Patch Changes

- [#5041](https://github.com/ardatan/graphql-tools/pull/5041)
  [`1b948acc`](https://github.com/ardatan/graphql-tools/commit/1b948accf76366f45f69fe212e0d600a85eb6a89)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@whatwg-node/fetch@^0.8.0` ↗︎](https://www.npmjs.com/package/@whatwg-node/fetch/v/0.8.0) (from
    `^0.7.0`, in `dependencies`)
- Updated dependencies
  [[`1b948acc`](https://github.com/ardatan/graphql-tools/commit/1b948accf76366f45f69fe212e0d600a85eb6a89)]:
  - @graphql-tools/executor-http@0.1.7

## 7.17.11

### Patch Changes

- [#5031](https://github.com/ardatan/graphql-tools/pull/5031)
  [`ab4cf86b`](https://github.com/ardatan/graphql-tools/commit/ab4cf86bf1330deacd95ecea2fcca54dd6590da1)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@whatwg-node/fetch@^0.7.0` ↗︎](https://www.npmjs.com/package/@whatwg-node/fetch/v/0.7.0) (from
    `^0.6.9`, in `dependencies`)
- Updated dependencies
  [[`ab4cf86b`](https://github.com/ardatan/graphql-tools/commit/ab4cf86bf1330deacd95ecea2fcca54dd6590da1)]:
  - @graphql-tools/executor-http@0.1.6

## 7.17.10

### Patch Changes

- [#5025](https://github.com/ardatan/graphql-tools/pull/5025)
  [`b09ea282`](https://github.com/ardatan/graphql-tools/commit/b09ea282f0945fb19f354af57aabddcd23b2a155)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/delegate@^9.0.25` ↗︎](https://www.npmjs.com/package/@graphql-tools/delegate/v/9.0.25)
    (from `9.0.25`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/executor-http@^0.1.4` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-http/v/0.1.4)
    (from `0.1.4`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/executor-graphql-ws@^0.0.9` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-graphql-ws/v/0.0.9)
    (from `0.0.9`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/executor-legacy-ws@^0.0.7` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-legacy-ws/v/0.0.7)
    (from `0.0.7`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/utils@^9.2.0` ↗︎](https://www.npmjs.com/package/@graphql-tools/utils/v/9.2.0)
    (from `9.2.0`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/wrap@^9.3.4` ↗︎](https://www.npmjs.com/package/@graphql-tools/wrap/v/9.3.4)
    (from `9.3.4`, in `dependencies`)
  - Updated dependency
    [`@ardatan/sync-fetch@^0.0.1` ↗︎](https://www.npmjs.com/package/@ardatan/sync-fetch/v/0.0.1)
    (from `0.0.1`, in `dependencies`)
  - Updated dependency
    [`@whatwg-node/fetch@^0.6.9` ↗︎](https://www.npmjs.com/package/@whatwg-node/fetch/v/0.6.9) (from
    `^0.6.0`, in `dependencies`)
  - Updated dependency [`ws@^8.12.0` ↗︎](https://www.npmjs.com/package/ws/v/8.12.0) (from `8.12.0`,
    in `dependencies`)
  - Updated dependency
    [`isomorphic-ws@^5.0.0` ↗︎](https://www.npmjs.com/package/isomorphic-ws/v/5.0.0) (from `5.0.0`,
    in `dependencies`)
- Updated dependencies
  [[`b09ea282`](https://github.com/ardatan/graphql-tools/commit/b09ea282f0945fb19f354af57aabddcd23b2a155),
  [`b09ea282`](https://github.com/ardatan/graphql-tools/commit/b09ea282f0945fb19f354af57aabddcd23b2a155),
  [`85659bca`](https://github.com/ardatan/graphql-tools/commit/85659bca1bdbd6d4a9a6e875acfbf9bb36056ea6),
  [`b5c8f640`](https://github.com/ardatan/graphql-tools/commit/b5c8f6407b74466ed0d2989000458cb59239e9af)]:
  - @graphql-tools/delegate@9.0.26
  - @graphql-tools/executor-http@0.1.5
  - @graphql-tools/wrap@9.3.5
  - @graphql-tools/utils@9.2.1
  - @graphql-tools/executor-graphql-ws@0.0.10
  - @graphql-tools/executor-legacy-ws@0.0.8

## 7.17.9

### Patch Changes

- Updated dependencies
  [[`d104ce50`](https://github.com/ardatan/graphql-tools/commit/d104ce50a9ee18e92ffc92c39ff87e1cffc2aa19)]:
  - @graphql-tools/executor-graphql-ws@0.0.9

## 7.17.8

### Patch Changes

- Updated dependencies
  [[`a94217e9`](https://github.com/ardatan/graphql-tools/commit/a94217e920c5d6237471ab6ad4d96cf230984177),
  [`62d074be`](https://github.com/ardatan/graphql-tools/commit/62d074be48779b1e096e056ca1233822c421dc99)]:
  - @graphql-tools/utils@9.2.0
  - @graphql-tools/delegate@9.0.25
  - @graphql-tools/executor-graphql-ws@0.0.8
  - @graphql-tools/executor-http@0.1.4
  - @graphql-tools/executor-legacy-ws@0.0.7
  - @graphql-tools/wrap@9.3.4

## 7.17.7

### Patch Changes

- Updated dependencies
  [[`cecf4c90`](https://github.com/ardatan/graphql-tools/commit/cecf4c90dc6b0cef51bc8ef7a54205455f4d94e4)]:
  - @graphql-tools/executor-http@0.1.3

## 7.17.6

### Patch Changes

- Updated dependencies
  [[`034b868f`](https://github.com/ardatan/graphql-tools/commit/034b868f0121de122155a5432eb5d42081493db3)]:
  - @graphql-tools/executor-http@0.1.2

## 7.17.5

### Patch Changes

- Updated dependencies
  [[`772b948a`](https://github.com/ardatan/graphql-tools/commit/772b948ae536ac23520e704b33f450c94252f113)]:
  - @graphql-tools/delegate@9.0.24
  - @graphql-tools/wrap@9.3.3

## 7.17.4

### Patch Changes

- Updated dependencies []:
  - @graphql-tools/delegate@9.0.23
  - @graphql-tools/wrap@9.3.2

## 7.17.3

### Patch Changes

- [`1c291f33`](https://github.com/ardatan/graphql-tools/commit/1c291f33ba5e42126b5335530c1ac4cd6b3eaf6a)
  Thanks [@ardatan](https://github.com/ardatan)! - Support regular queries and mutations in WS
  Executor

- Updated dependencies
  [[`1c291f33`](https://github.com/ardatan/graphql-tools/commit/1c291f33ba5e42126b5335530c1ac4cd6b3eaf6a)]:
  - @graphql-tools/executor-graphql-ws@0.0.7

## 7.17.2

### Patch Changes

- Updated dependencies
  [[`d9bcb5b6`](https://github.com/ardatan/graphql-tools/commit/d9bcb5b642d7e9724cc1cc6499cf6cdcfd42c102),
  [`fdb3e4c4`](https://github.com/ardatan/graphql-tools/commit/fdb3e4c4bbd004c92b52c55a0733793339822639)]:
  - @graphql-tools/executor-http@0.1.1
  - @graphql-tools/wrap@9.3.1

## 7.17.1

### Patch Changes

- Updated dependencies
  [[`be24e9ef`](https://github.com/ardatan/graphql-tools/commit/be24e9efaaf0f159e32d8f6271275df202240ad5),
  [`be24e9ef`](https://github.com/ardatan/graphql-tools/commit/be24e9efaaf0f159e32d8f6271275df202240ad5)]:
  - @graphql-tools/executor-http@0.1.0

## 7.17.0

### Minor Changes

- [#4960](https://github.com/ardatan/graphql-tools/pull/4960)
  [`499365aa`](https://github.com/ardatan/graphql-tools/commit/499365aa3f33148a47e708351416b6a54c17655a)
  Thanks [@ardatan](https://github.com/ardatan)! - Deprecate \`introspectSchema\` in favor of the
  new \`schemaFromExecutor\`

### Patch Changes

- [#4941](https://github.com/ardatan/graphql-tools/pull/4941)
  [`0e5d250c`](https://github.com/ardatan/graphql-tools/commit/0e5d250cbac7ab003c45020b5ea464a8924eed01)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@whatwg-node/fetch@^0.6.0` ↗︎](https://www.npmjs.com/package/@whatwg-node/fetch/v/0.6.0) (from
    `^0.5.0`, in `dependencies`)

- [#4952](https://github.com/ardatan/graphql-tools/pull/4952)
  [`1c4853cb`](https://github.com/ardatan/graphql-tools/commit/1c4853cb8563d83c0d862d3c11257c48c7d1469c)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency [`ws@8.12.0` ↗︎](https://www.npmjs.com/package/ws/v/8.12.0) (from `8.11.0`, in
    `dependencies`)
- Updated dependencies
  [[`a4d36fcc`](https://github.com/ardatan/graphql-tools/commit/a4d36fccce6113843a55b77c96328727f4c748bc),
  [`1c4853cb`](https://github.com/ardatan/graphql-tools/commit/1c4853cb8563d83c0d862d3c11257c48c7d1469c),
  [`0e5d250c`](https://github.com/ardatan/graphql-tools/commit/0e5d250cbac7ab003c45020b5ea464a8924eed01),
  [`a4d36fcc`](https://github.com/ardatan/graphql-tools/commit/a4d36fccce6113843a55b77c96328727f4c748bc),
  [`1c4853cb`](https://github.com/ardatan/graphql-tools/commit/1c4853cb8563d83c0d862d3c11257c48c7d1469c),
  [`a4d36fcc`](https://github.com/ardatan/graphql-tools/commit/a4d36fccce6113843a55b77c96328727f4c748bc),
  [`499365aa`](https://github.com/ardatan/graphql-tools/commit/499365aa3f33148a47e708351416b6a54c17655a),
  [`e3ec35ed`](https://github.com/ardatan/graphql-tools/commit/e3ec35ed27d4a329739c8da6be06ce74c8f25591)]:
  - @graphql-tools/delegate@9.0.22
  - @graphql-tools/executor-graphql-ws@0.0.6
  - @graphql-tools/executor-http@0.0.9
  - @graphql-tools/executor-legacy-ws@0.0.6
  - @graphql-tools/wrap@9.3.0
  - @graphql-tools/utils@9.1.4

## 7.16.29

### Patch Changes

- Updated dependencies
  [[`d0383dd6`](https://github.com/ardatan/graphql-tools/commit/d0383dd664e74e653bd933b5e4aefd3ea77b5a52)]:
  - @graphql-tools/executor-http@0.0.8

## 7.16.28

### Patch Changes

- Updated dependencies
  [[`13177794`](https://github.com/ardatan/graphql-tools/commit/131777947d111e6a952d9e0e581fd651664101a1)]:
  - @graphql-tools/delegate@9.0.21
  - @graphql-tools/wrap@9.2.23

## 7.16.27

### Patch Changes

- Updated dependencies
  [[`55e24643`](https://github.com/ardatan/graphql-tools/commit/55e24643fac7eb25b7e4a6fefb15bd48ee562593)]:
  - @graphql-tools/wrap@9.2.22

## 7.16.26

### Patch Changes

- Updated dependencies
  [[`969e264d`](https://github.com/ardatan/graphql-tools/commit/969e264df43bab2a7d0d21c09cb3d73c938b0895)]:
  - @graphql-tools/executor-http@0.0.7

## 7.16.25

### Patch Changes

- Updated dependencies
  [[`eb6cd8b6`](https://github.com/ardatan/graphql-tools/commit/eb6cd8b65dc72434348c259538b233e57a58eb1a),
  [`eb6cd8b6`](https://github.com/ardatan/graphql-tools/commit/eb6cd8b65dc72434348c259538b233e57a58eb1a)]:
  - @graphql-tools/delegate@9.0.20
  - @graphql-tools/wrap@9.2.21

## 7.16.24

### Patch Changes

- Updated dependencies
  [[`904fe770`](https://github.com/ardatan/graphql-tools/commit/904fe770a355ee3d79464c3bbf0375d2dcd64759),
  [`904fe770`](https://github.com/ardatan/graphql-tools/commit/904fe770a355ee3d79464c3bbf0375d2dcd64759)]:
  - @graphql-tools/executor-http@0.0.6
  - @graphql-tools/utils@9.1.3
  - @graphql-tools/delegate@9.0.19
  - @graphql-tools/executor-graphql-ws@0.0.5
  - @graphql-tools/executor-legacy-ws@0.0.5
  - @graphql-tools/wrap@9.2.20

## 7.16.23

### Patch Changes

- Updated dependencies
  [[`13c24883`](https://github.com/ardatan/graphql-tools/commit/13c24883004d5330f7402cb20566e37535c5729b),
  [`b5e6459f`](https://github.com/ardatan/graphql-tools/commit/b5e6459f87cd8720457ce9bff38f3dfa0cb3c150)]:
  - @graphql-tools/delegate@9.0.18
  - @graphql-tools/utils@9.1.2
  - @graphql-tools/wrap@9.2.19
  - @graphql-tools/executor-graphql-ws@0.0.4
  - @graphql-tools/executor-http@0.0.5
  - @graphql-tools/executor-legacy-ws@0.0.4

## 7.16.22

### Patch Changes

- Updated dependencies
  [[`02126e63`](https://github.com/ardatan/graphql-tools/commit/02126e631b103617e0f07b90e157d5be5678ef84)]:
  - @graphql-tools/wrap@9.2.18

## 7.16.21

### Patch Changes

- Updated dependencies
  [[`7aa610ae`](https://github.com/ardatan/graphql-tools/commit/7aa610ae01d63eebab92b0677650457338e73827)]:
  - @graphql-tools/wrap@9.2.17

## 7.16.20

### Patch Changes

- Updated dependencies
  [[`92dd4714`](https://github.com/ardatan/graphql-tools/commit/92dd4714acc3881f0bccf5734339c4f34f9fe2d4)]:
  - @graphql-tools/executor-http@0.0.4

## 7.16.19

### Patch Changes

- Updated dependencies
  [[`5bd8c0dc`](https://github.com/ardatan/graphql-tools/commit/5bd8c0dc565ec46b3ae2b507ed3f039e96a63ddb)]:
  - @graphql-tools/wrap@9.2.16

## 7.16.18

### Patch Changes

- Updated dependencies
  [[`e3f81ea5`](https://github.com/ardatan/graphql-tools/commit/e3f81ea5bf449dafee45d6f770f88af8354aeffc)]:
  - @graphql-tools/wrap@9.2.15

## 7.16.17

### Patch Changes

- Updated dependencies
  [[`df81034c`](https://github.com/ardatan/graphql-tools/commit/df81034c48b49ed5690f0c8cc61dc8dc47830bf8)]:
  - @graphql-tools/wrap@9.2.14

## 7.16.16

### Patch Changes

- Updated dependencies
  [[`7411a5e7`](https://github.com/ardatan/graphql-tools/commit/7411a5e71a8138d9ccfe907b1fb01e62fcbb0cdb)]:
  - @graphql-tools/utils@9.1.1
  - @graphql-tools/delegate@9.0.17
  - @graphql-tools/executor-graphql-ws@0.0.3
  - @graphql-tools/executor-http@0.0.3
  - @graphql-tools/executor-legacy-ws@0.0.3
  - @graphql-tools/wrap@9.2.13

## 7.16.15

### Patch Changes

- Updated dependencies []:
  - @graphql-tools/delegate@9.0.16
  - @graphql-tools/wrap@9.2.12

## 7.16.14

### Patch Changes

- [`e2fc041e`](https://github.com/ardatan/graphql-tools/commit/e2fc041e6f751c70efc20e8a02cbf88da0b905d2)
  Thanks [@ardatan](https://github.com/ardatan)! - Improve typings

- Updated dependencies
  [[`e2fc041e`](https://github.com/ardatan/graphql-tools/commit/e2fc041e6f751c70efc20e8a02cbf88da0b905d2)]:
  - @graphql-tools/executor-graphql-ws@0.0.2
  - @graphql-tools/executor-http@0.0.2
  - @graphql-tools/executor-legacy-ws@0.0.2

## 7.16.13

### Patch Changes

- [#4829](https://github.com/ardatan/graphql-tools/pull/4829)
  [`61812ccb`](https://github.com/ardatan/graphql-tools/commit/61812ccb97d6e179e74d72661dd0736f6ca0a7ff)
  Thanks [@ardatan](https://github.com/ardatan)! - dependencies updates:
  - Added dependency
    [`@graphql-tools/executor-http@0.0.0` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-http/v/0.0.0)
    (to `dependencies`)
  - Added dependency
    [`@graphql-tools/executor-graphql-ws@0.0.0` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-graphql-ws/v/0.0.0)
    (to `dependencies`)
  - Added dependency
    [`@graphql-tools/executor-legacy-ws@0.0.0` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-legacy-ws/v/0.0.0)
    (to `dependencies`)
  - Removed dependency [`@types/ws@^8.0.0` ↗︎](https://www.npmjs.com/package/@types/ws/v/8.0.0) (from
    `dependencies`)
  - Removed dependency [`dset@^3.1.2` ↗︎](https://www.npmjs.com/package/dset/v/3.1.2) (from
    `dependencies`)
  - Removed dependency
    [`extract-files@^11.0.0` ↗︎](https://www.npmjs.com/package/extract-files/v/11.0.0) (from
    `dependencies`)
  - Removed dependency [`graphql-ws@^5.4.1` ↗︎](https://www.npmjs.com/package/graphql-ws/v/5.4.1)
    (from `dependencies`)
  - Removed dependency [`meros@^1.1.4` ↗︎](https://www.npmjs.com/package/meros/v/1.1.4) (from
    `dependencies`)
  - Removed dependency [`ws@^8.3.0` ↗︎](https://www.npmjs.com/package/ws/v/8.3.0) (from
    `dependencies`)

- [#4829](https://github.com/ardatan/graphql-tools/pull/4829)
  [`61812ccb`](https://github.com/ardatan/graphql-tools/commit/61812ccb97d6e179e74d72661dd0736f6ca0a7ff)
  Thanks [@ardatan](https://github.com/ardatan)! - Break down UrlLoader into different pieces

- Updated dependencies
  [[`61812ccb`](https://github.com/ardatan/graphql-tools/commit/61812ccb97d6e179e74d72661dd0736f6ca0a7ff)]:
  - @graphql-tools/executor-graphql-ws@0.0.1
  - @graphql-tools/executor-http@0.0.1
  - @graphql-tools/executor-legacy-ws@0.0.1

## 7.16.12

### Patch Changes

- Updated dependencies
  [[`1270b75a`](https://github.com/ardatan/graphql-tools/commit/1270b75a01ffca0d3f301bb809a572e0ee7b1c88),
  [`c0639dd0`](https://github.com/ardatan/graphql-tools/commit/c0639dd0065db1b5bcedaabf58b11945714bab8d)]:
  - @graphql-tools/wrap@9.2.11
  - @graphql-tools/utils@9.1.0
  - @graphql-tools/delegate@9.0.15

## 7.16.11

### Patch Changes

- Updated dependencies
  [[`a58cd6d3`](https://github.com/ardatan/graphql-tools/commit/a58cd6d38d7856edbf9404a3694d592cd1c383d1)]:
  - @graphql-tools/wrap@9.2.10

## 7.16.10

### Patch Changes

- [`d83b1960`](https://github.com/ardatan/graphql-tools/commit/d83b19605be71481ccf8effd80d5254423ea811a)
  Thanks [@ardatan](https://github.com/ardatan)! - Fix @stream support

- Updated dependencies
  [[`d83b1960`](https://github.com/ardatan/graphql-tools/commit/d83b19605be71481ccf8effd80d5254423ea811a)]:
  - @graphql-tools/utils@9.0.1
  - @graphql-tools/delegate@9.0.14
  - @graphql-tools/wrap@9.2.9

## 7.16.9

### Patch Changes

- Updated dependencies []:
  - @graphql-tools/delegate@9.0.13
  - @graphql-tools/wrap@9.2.8

## 7.16.8

### Patch Changes

- Updated dependencies []:
  - @graphql-tools/delegate@9.0.12
  - @graphql-tools/wrap@9.2.7

## 7.16.7

### Patch Changes

- Updated dependencies
  [[`80836fa7`](https://github.com/ardatan/graphql-tools/commit/80836fa78af3c6e61c61fe4d3bc52831b2c58931),
  [`8f6d3efc`](https://github.com/ardatan/graphql-tools/commit/8f6d3efc92b25236f5a3a761ea7ba2f0a7c7f550),
  [`80836fa7`](https://github.com/ardatan/graphql-tools/commit/80836fa78af3c6e61c61fe4d3bc52831b2c58931),
  [`80836fa7`](https://github.com/ardatan/graphql-tools/commit/80836fa78af3c6e61c61fe4d3bc52831b2c58931),
  [`80836fa7`](https://github.com/ardatan/graphql-tools/commit/80836fa78af3c6e61c61fe4d3bc52831b2c58931)]:
  - @graphql-tools/utils@9.0.0
  - @graphql-tools/delegate@9.0.11
  - @graphql-tools/wrap@9.2.6

## 7.16.6

### Patch Changes

- Updated dependencies
  [[`f7daf777`](https://github.com/ardatan/graphql-tools/commit/f7daf7777cc214801886e4a45c0389bc5837d175),
  [`c1d01f3d`](https://github.com/ardatan/graphql-tools/commit/c1d01f3dd19b35dae4d4838af7f27490655549c6)]:
  - @graphql-tools/utils@8.13.1
  - @graphql-tools/wrap@9.2.5
  - @graphql-tools/delegate@9.0.10

## 7.16.5

### Patch Changes

- [#4772](https://github.com/ardatan/graphql-tools/pull/4772)
  [`884c7ef7`](https://github.com/ardatan/graphql-tools/commit/884c7ef7bc549421fad6cbf38616d4a9eb9f8738)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@whatwg-node/fetch@^0.5.0` ↗︎](https://www.npmjs.com/package/@whatwg-node/fetch/v/0.5.0) (from
    `^0.4.0`, in `dependencies`)

- Updated dependencies
  [[`df5848b8`](https://github.com/ardatan/graphql-tools/commit/df5848b85102827f004f23aded7cf802cdcde00f),
  [`df5848b8`](https://github.com/ardatan/graphql-tools/commit/df5848b85102827f004f23aded7cf802cdcde00f),
  [`df5848b8`](https://github.com/ardatan/graphql-tools/commit/df5848b85102827f004f23aded7cf802cdcde00f),
  [`df5848b8`](https://github.com/ardatan/graphql-tools/commit/df5848b85102827f004f23aded7cf802cdcde00f)]:
  - @graphql-tools/delegate@9.0.9
  - @graphql-tools/utils@8.13.0
  - @graphql-tools/wrap@9.2.4

## 7.16.4

### Patch Changes

- Updated dependencies
  [[`0402894d`](https://github.com/ardatan/graphql-tools/commit/0402894d0b2747ae5d98d28df9b39d6a06cc5f2a)]:
  - @graphql-tools/delegate@9.0.8
  - @graphql-tools/wrap@9.2.3

## 7.16.3

### Patch Changes

- Updated dependencies
  [[`00c4a1a4`](https://github.com/ardatan/graphql-tools/commit/00c4a1a44e14b9950f44d56f44967ab7a0121706)]:
  - @graphql-tools/delegate@9.0.7
  - @graphql-tools/wrap@9.2.2

## 7.16.2

### Patch Changes

- Updated dependencies
  [[`c21a895a`](https://github.com/ardatan/graphql-tools/commit/c21a895a19721f73037d43e664aa8346f59356e8)]:
  - @graphql-tools/wrap@9.2.1

## 7.16.1

### Patch Changes

- Updated dependencies
  [[`43c736bd`](https://github.com/ardatan/graphql-tools/commit/43c736bd1865c00898966a7ed14060496c9e6a0c),
  [`43c736bd`](https://github.com/ardatan/graphql-tools/commit/43c736bd1865c00898966a7ed14060496c9e6a0c)]:
  - @graphql-tools/utils@8.12.0
  - @graphql-tools/wrap@9.2.0
  - @graphql-tools/delegate@9.0.6

## 7.16.0

### Minor Changes

- [#4703](https://github.com/ardatan/graphql-tools/pull/4703)
  [`dd8886d1`](https://github.com/ardatan/graphql-tools/commit/dd8886d1534fdf73b7cfb6d54b13a3db5812b38b)
  Thanks [@ardatan](https://github.com/ardatan)! - Support application/graphql-response+json per
  GraphQL over HTTP spec

- [#4703](https://github.com/ardatan/graphql-tools/pull/4703)
  [`dd8886d1`](https://github.com/ardatan/graphql-tools/commit/dd8886d1534fdf73b7cfb6d54b13a3db5812b38b)
  Thanks [@ardatan](https://github.com/ardatan)! - URL Loader no longer throws but returns an
  execution result with errors

### Patch Changes

- [#4700](https://github.com/ardatan/graphql-tools/pull/4700)
  [`939e07ca`](https://github.com/ardatan/graphql-tools/commit/939e07cae38ff179e00c2ff2a23b70f6259971ef)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@whatwg-node/fetch@^0.4.0` ↗︎](https://www.npmjs.com/package/@whatwg-node/fetch/v/null) (from
    `^0.3.0`, in `dependencies`)

- [#4703](https://github.com/ardatan/graphql-tools/pull/4703)
  [`dd8886d1`](https://github.com/ardatan/graphql-tools/commit/dd8886d1534fdf73b7cfb6d54b13a3db5812b38b)
  Thanks [@ardatan](https://github.com/ardatan)! - dependencies updates:
  - Removed dependency
    [`@n1ru4l/graphql-live-query@^0.10.0` ↗︎](https://www.npmjs.com/package/@n1ru4l/graphql-live-query/v/null)
    (from `dependencies`)

- [#4703](https://github.com/ardatan/graphql-tools/pull/4703)
  [`dd8886d1`](https://github.com/ardatan/graphql-tools/commit/dd8886d1534fdf73b7cfb6d54b13a3db5812b38b)
  Thanks [@ardatan](https://github.com/ardatan)! - `multipart` and `graphqlSSEOptions` options have
  been removed. Multipart request will be done only if variables have extractable file or blob
  objects

- Updated dependencies
  [[`dd8886d1`](https://github.com/ardatan/graphql-tools/commit/dd8886d1534fdf73b7cfb6d54b13a3db5812b38b)]:
  - @graphql-tools/wrap@9.1.0

## 7.15.0

### Minor Changes

- [`2926a270`](https://github.com/ardatan/graphql-tools/commit/2926a27098a94469306664add1f8c232ac6de6e7)
  Thanks [@ardatan](https://github.com/ardatan)! - Do not pass credentials: same-origin by default
  because it is already default per spec

  This prevents an error like (The 'credentials' field on 'RequestInitializerDict' is not
  implemented.) on the environments that don't support `credentials` flag like CF Workers.

## 7.14.3

### Patch Changes

- Updated dependencies
  [[`71cb4fae`](https://github.com/ardatan/graphql-tools/commit/71cb4faeb0833a228520a7bc2beed8ac7274443f),
  [`403ed450`](https://github.com/ardatan/graphql-tools/commit/403ed4507eff7cd509f410f7542a702da72e1a9a)]:
  - @graphql-tools/utils@8.11.0
  - @graphql-tools/delegate@9.0.5
  - @graphql-tools/wrap@9.0.6

## 7.14.2

### Patch Changes

- [#4689](https://github.com/ardatan/graphql-tools/pull/4689)
  [`f8610d24`](https://github.com/ardatan/graphql-tools/commit/f8610d240083a621852c21342139c12d736ac6af)
  Thanks [@paales](https://github.com/paales)! - When using useGETForQueries make the URL as short
  as possible by stripping out all ignored characters

## 7.14.1

### Patch Changes

- [#4665](https://github.com/ardatan/graphql-tools/pull/4665)
  [`5e9b1c06`](https://github.com/ardatan/graphql-tools/commit/5e9b1c066ed02fcac54cd79080c89e327d8d2f53)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@whatwg-node/fetch@^0.3.0` ↗︎](https://www.npmjs.com/package/@whatwg-node/fetch/v/null) (from
    `^0.2.9`, in `dependencies`)

- Updated dependencies
  [[`4fe3d9c0`](https://github.com/ardatan/graphql-tools/commit/4fe3d9c037e9c138bd8a9b04b3977d74eba32c97),
  [`4e4fac0a`](https://github.com/ardatan/graphql-tools/commit/4e4fac0a8a46b5498a30a81932ef28d1f788efaa)]:
  - @graphql-tools/utils@8.10.1
  - @graphql-tools/wrap@9.0.5
  - @graphql-tools/delegate@9.0.4

## 7.14.0

### Minor Changes

- [`768432c8`](https://github.com/ardatan/graphql-tools/commit/768432c8f75a5684de802988bed1df814a9ef191)
  Thanks [@ardatan](https://github.com/ardatan)! - Pass GraphQL context and GraphQLResolveInfo to
  the fetch function

## 7.13.9

### Patch Changes

- [#4655](https://github.com/ardatan/graphql-tools/pull/4655)
  [`b6f1f5ce`](https://github.com/ardatan/graphql-tools/commit/b6f1f5ce847cc1e12da29f7adc1be298c32d1162)
  Thanks [@ardatan](https://github.com/ardatan)! - Fix defer/stream multipart response support

## 7.13.8

### Patch Changes

- [#4640](https://github.com/ardatan/graphql-tools/pull/4640)
  [`27bdc237`](https://github.com/ardatan/graphql-tools/commit/27bdc23713a5176485ac940fc5431256b4f2de8d)
  Thanks [@ardatan](https://github.com/ardatan)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/delegate@9.0.3` ↗︎](https://www.npmjs.com/package/@graphql-tools/delegate/v/9.0.3)
    (was `9.0.2`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/wrap@9.0.3` ↗︎](https://www.npmjs.com/package/@graphql-tools/wrap/v/9.0.3) (was
    `9.0.2`, in `dependencies`)
  - Updated dependency
    [`@whatwg-node/fetch@^0.2.9` ↗︎](https://www.npmjs.com/package/@whatwg-node/fetch/v/^0.2.9) (was
    `^0.2.4`, in `dependencies`)

* [#4640](https://github.com/ardatan/graphql-tools/pull/4640)
  [`27bdc237`](https://github.com/ardatan/graphql-tools/commit/27bdc23713a5176485ac940fc5431256b4f2de8d)
  Thanks [@ardatan](https://github.com/ardatan)! - Bump fetch package

- [#4640](https://github.com/ardatan/graphql-tools/pull/4640)
  [`27bdc237`](https://github.com/ardatan/graphql-tools/commit/27bdc23713a5176485ac940fc5431256b4f2de8d)
  Thanks [@ardatan](https://github.com/ardatan)! - Even if 'multipart' is set to true but there is
  no files in the variables, still use regular JSON request

- Updated dependencies
  [[`27bdc237`](https://github.com/ardatan/graphql-tools/commit/27bdc23713a5176485ac940fc5431256b4f2de8d)]:
  - @graphql-tools/wrap@9.0.4

## 7.13.7

### Patch Changes

- [`0555a972`](https://github.com/ardatan/graphql-tools/commit/0555a972f010d2b3ca93b9164b26474a78d0b20b)
  Thanks [@ardatan](https://github.com/ardatan)! - Bump versions

- Updated dependencies
  [[`0555a972`](https://github.com/ardatan/graphql-tools/commit/0555a972f010d2b3ca93b9164b26474a78d0b20b)]:
  - @graphql-tools/delegate@9.0.3
  - @graphql-tools/wrap@9.0.3

## 7.13.6

### Patch Changes

- Updated dependencies
  [[`29ee7542`](https://github.com/ardatan/graphql-tools/commit/29ee7542649e9c938bdb9c751bd3a2f56d17cb55)]:
  - @graphql-tools/delegate@9.0.2
  - @graphql-tools/wrap@9.0.2

## 7.13.5

### Patch Changes

- Updated dependencies
  [[`2609d71f`](https://github.com/ardatan/graphql-tools/commit/2609d71f7c3a0ef2b381c51d9ce60b0de49f9b27)]:
  - @graphql-tools/utils@8.10.0
  - @graphql-tools/delegate@9.0.1
  - @graphql-tools/wrap@9.0.1

## 7.13.4

### Patch Changes

- [#4624](https://github.com/ardatan/graphql-tools/pull/4624)
  [`e3167edc`](https://github.com/ardatan/graphql-tools/commit/e3167edc98172fda88ce2306c10c7d4a23d91d67)
  Thanks [@n1ru4l](https://github.com/n1ru4l)! - Fix CommonJS TypeScript resolution with
  `moduleResolution` `node16` or `nodenext`

- Updated dependencies
  [[`e3167edc`](https://github.com/ardatan/graphql-tools/commit/e3167edc98172fda88ce2306c10c7d4a23d91d67),
  [`d8dc67aa`](https://github.com/ardatan/graphql-tools/commit/d8dc67aa6cb05bf10f5f16e90690e5ccc87b3426)]:
  - @graphql-tools/delegate@9.0.0
  - @graphql-tools/utils@8.9.1
  - @graphql-tools/wrap@9.0.0

## 7.13.3

### Patch Changes

- 4dc7c3a0: Ignore readable stream errors after completion (browsers raise errors after canceling
  fetch requests)

## 7.13.2

### Patch Changes

- 3c8fb360: chore(deps): update @whatwg-node/fetch to fix vulnerability

## 7.13.1

### Patch Changes

- Updated dependencies [2a3b45e3]
  - @graphql-tools/utils@8.9.0
  - @graphql-tools/delegate@8.8.1
  - @graphql-tools/wrap@8.5.1

## 7.13.0

### Minor Changes

- e98c84a3: Handle SSE responses by using TextDecoderStream if fetch API returns ReadableStream but
  not AsyncIterable. Previously we handle that with some extra logic that is already available in
  TextDecoderStream

## 7.12.2

### Patch Changes

- eda0da95: Replace 'cross-undici-fetch' with '@whatwg-node/fetch' since the previous one is
  deprecated

## 7.12.1

### Patch Changes

- ead60ca3: Upgrade cross-undici-fetch to the latest that uses undici@5.5.1 as pinned dependency
  until the issues with 5.6.0 fixed

## 7.12.0

### Minor Changes

- adbf372c: Some environments like CF Workers don't support `credentials` in RequestInit object. But
  by default UrlLoader sends 'same-origin' and it wasn't possible to disable it. Now you can pass
  'disable' to remove `credentials` property from RequestInit object completely.

  ```ts
  new UrlLoader().load(url, { credentials: 'disable' })
  ```

## 7.11.0

### Minor Changes

- d76a299c: Support TypeScript module resolution.

### Patch Changes

- Updated dependencies [a0abbbcd]
- Updated dependencies [d76a299c]
  - @graphql-tools/utils@8.8.0
  - @graphql-tools/delegate@8.8.0
  - @graphql-tools/wrap@8.5.0

## 7.10.0

### Minor Changes

- 4914970b: New 'batch' flag! Now you can configure your remote schema to batch parallel queries to
  the upstream.

### Patch Changes

- Updated dependencies [6df204de]
- Updated dependencies [4914970b]
  - @graphql-tools/delegate@8.7.12
  - @graphql-tools/utils@8.7.0
  - @graphql-tools/wrap@8.4.21

## 7.9.25

### Patch Changes

- 05218bfe: Handle legacy protocol properly

## 7.9.24

### Patch Changes

- 041c5ba1: Use caret range for the tslib dependency
- Updated dependencies [041c5ba1]
  - @graphql-tools/delegate@8.7.11
  - @graphql-tools/utils@8.6.13
  - @graphql-tools/wrap@8.4.20

## 7.9.23

### Patch Changes

- Updated dependencies [7c3b2797]
- Updated dependencies [da7ad43b]
  - @graphql-tools/wrap@8.4.19
  - @graphql-tools/utils@8.6.12
  - @graphql-tools/delegate@8.7.10

## 7.9.22

### Patch Changes

- Updated dependencies [c0762ee3]
  - @graphql-tools/utils@8.6.11
  - @graphql-tools/delegate@8.7.9
  - @graphql-tools/wrap@8.4.18

## 7.9.21

### Patch Changes

- Updated dependencies [0fc510cb]
  - @graphql-tools/utils@8.6.10
  - @graphql-tools/delegate@8.7.8
  - @graphql-tools/wrap@8.4.17

## 7.9.20

### Patch Changes

- ab0549cc: fix(url-loader): handle live queries as subscriptions correctly

## 7.9.19

### Patch Changes

- 627565a8: Bump cross-undici-fetch

## 7.9.18

### Patch Changes

- 84ae31ea: Bump cross-undici-fetch

## 7.9.17

### Patch Changes

- 3d89a26e: Bump cross-undici-fetch for Node 14 compat

## 7.9.16

### Patch Changes

- 4b70d2be: Bump cross-undici-fetch for Node 18 compatibility

## 7.9.15

### Patch Changes

- dd8563f1: Remove GraphQL Yoga dependency from url-loader

## 7.9.14

### Patch Changes

- Updated dependencies [31a33e2b]
  - @graphql-tools/utils@8.6.9
  - @graphql-tools/delegate@8.7.7
  - @graphql-tools/wrap@8.4.16

## 7.9.13

### Patch Changes

- 8d9f48bc: Remove graphql-sse dependency completely
- Updated dependencies [26e4b464]
  - @graphql-tools/delegate@8.7.6
  - @graphql-tools/wrap@8.4.15

## 7.9.12

### Patch Changes

- 43758d61: Remove subscriptions-transport-ws and graphql-sse dependency
- Updated dependencies [cb238877]
  - @graphql-tools/utils@8.6.8
  - @graphql-tools/delegate@8.7.5
  - @graphql-tools/wrap@8.4.14

## 7.9.11

### Patch Changes

- 0bbb1769: Refine generic typings using `extends X` when appropriate

  Typescript 4.7 has stricter requirements around generics which is explained well in the related
  PR: https://github.com/microsoft/TypeScript/pull/48366

  These changes resolve the errors that these packages will face when attempting to upgrade to TS
  4.7 (still in beta at the time of writing this). Landing these changes now will allow other TS
  libraries which depend on these packages to experiment with TS 4.7 in the meantime.

- Updated dependencies [0bbb1769]
  - @graphql-tools/delegate@8.7.4
  - @graphql-tools/utils@8.6.7
  - @graphql-tools/wrap@8.4.13

## 7.9.10

### Patch Changes

- fe9402af: Bump data-loader and cross-undici-fetch
- Updated dependencies [fe9402af]
  - @graphql-tools/delegate@8.7.3
  - @graphql-tools/wrap@8.4.12

## 7.9.9

### Patch Changes

- Updated dependencies [904c0847]
  - @graphql-tools/utils@8.6.6
  - @graphql-tools/delegate@8.7.2
  - @graphql-tools/wrap@8.4.11

## 7.9.8

### Patch Changes

- @graphql-tools/delegate@8.7.1
- @graphql-tools/wrap@8.4.10

## 7.9.7

### Patch Changes

- Updated dependencies [d8fd6b94]
  - @graphql-tools/delegate@8.7.0
  - @graphql-tools/wrap@8.4.9

## 7.9.6

### Patch Changes

- Updated dependencies [be2c02d7]
  - @graphql-tools/utils@8.6.5
  - @graphql-tools/delegate@8.6.1
  - @graphql-tools/wrap@8.4.8

## 7.9.5

### Patch Changes

- Updated dependencies [c40e801f]
- Updated dependencies [d36d530b]
  - @graphql-tools/delegate@8.6.0
  - @graphql-tools/utils@8.6.4
  - @graphql-tools/wrap@8.4.7

## 7.9.4

### Patch Changes

- 0c0c6857: fix - align versions
- Updated dependencies [0c0c6857]
  - @graphql-tools/delegate@8.5.4
  - @graphql-tools/wrap@8.4.6

## 7.9.3

### Patch Changes

- 3da3d66c: fix - align versions
- Updated dependencies [3da3d66c]
  - @graphql-tools/wrap@8.4.5
  - @graphql-tools/utils@8.6.3

## 7.9.2

### Patch Changes

- c84840cd: fix(url-loader): get dynamic endpoint value correctly
- Updated dependencies [c84840cd]
  - @graphql-tools/wrap@8.4.4

## 7.9.1

### Patch Changes

- 6609981d: enhance(url-loader): improve executor generation

## 7.9.0

### Minor Changes

- 2c647764: enhance(url-loader): use JSON.parse(response.text()) to respect JSON.parse & stringify
  polyfills

## 7.8.0

### Minor Changes

- e351f661: feat(url-loader): retry/timeout
- e351f661: feat(url-loader): provide custom endpoint url in the extensions

## 7.7.2

### Patch Changes

- 18341363: feat(visitResult): ignore if field not present in visited object
- Updated dependencies [18341363]
  - @graphql-tools/delegate@8.5.1
  - @graphql-tools/wrap@8.4.2
  - @graphql-tools/utils@8.6.2

## 7.7.1

### Patch Changes

- d57c56d2: bump cross-undici-fetch

## 7.7.0

### Minor Changes

- 787f4b94: Added support for .graphqls extension to url-loader

## 7.6.0

### Minor Changes

- 21abe270: - Handle W3C File/Blob Inputs with multipart request
  - Better error message in case of bad response type

## 7.5.3

### Patch Changes

- 3a33c9d8: adjust accept headers sent to the server.
  - `text/event-stream` is only sent if Subscriptions are executed over SSE (GET).
  - `multipart/mixed` is only send for POST requests

## 7.5.2

### Patch Changes

- 63a29361: fix(url-loader): handle SSE ping event correctly

## 7.5.1

### Patch Changes

- ef9c3853: fix: bump Node \<v16.5 compatible version

## 7.5.0

### Minor Changes

- 41d9a996: enhance: use undici instead of node-fetch if available

## 7.4.2

### Patch Changes

- 981eef80: enhance: remove isPromise and cleanup file-upload handling
- 4bfb3428: enhance: use ^ for tslib dependency
- Updated dependencies [981eef80]
- Updated dependencies [4bfb3428]
  - @graphql-tools/wrap@8.3.1
  - @graphql-tools/delegate@8.4.1
  - @graphql-tools/utils@8.5.1

## 7.4.1

### Patch Changes

- 5dfea0b5: Correctly handle response cancelation for SSE (subscriptions and live queries) and HTTP
  Multipart responses (defer and stream).

  `AbortController.signal` wasn't passed to `Request` while calling `fetch`, so it wasn't possible
  to stop the HTTP request by the user.

## 7.4.0

### Minor Changes

- ad04dc79: enhance: make operationType optional

### Patch Changes

- Updated dependencies [ad04dc79]
  - @graphql-tools/delegate@8.4.0
  - @graphql-tools/utils@8.5.0
  - @graphql-tools/wrap@8.3.0

## 7.3.0

### Minor Changes

- 9b1026dd: replace heavy lodash dependency with dset/merge

### Patch Changes

- 2563447a: fix(url-loader): handle SSE correctly with ReadableStream

## 7.2.1

### Patch Changes

- f895177e: fix(url-loader): incremental delivery for defer/stream and SSE

## 7.2.0

### Minor Changes

- eeba7390: Integrate and document `graphql-sse`

## 7.1.0

### Minor Changes

- c5b0719c: feat: GraphQL v16 support

### Patch Changes

- Updated dependencies [c5b0719c]
- Updated dependencies [c5b0719c]
- Updated dependencies [c5b0719c]
- Updated dependencies [c5b0719c]
- Updated dependencies [c5b0719c]
  - @graphql-tools/delegate@8.2.0
  - @graphql-tools/utils@8.2.0
  - @graphql-tools/wrap@8.1.0

## 7.0.12

### Patch Changes

- e4dc54de: Add missing `@types/ws` dependency
- Updated dependencies [c8c13ed1]
  - @graphql-tools/delegate@8.1.1
  - @graphql-tools/utils@8.1.2

## 7.0.11

### Patch Changes

- e50852e6: use version ranges instead of a fixed version for the graphql-tools package versions
- Updated dependencies [631b11bd]
- Updated dependencies [e50852e6]
  - @graphql-tools/delegate@8.1.0
  - @graphql-tools/wrap@8.0.13

## 7.0.10

### Patch Changes

- Updated dependencies [2c807ddb]
  - @graphql-tools/utils@8.1.1
  - @graphql-tools/delegate@8.0.10
  - @graphql-tools/wrap@8.0.12

## 7.0.9

### Patch Changes

- Updated dependencies [9a13357c]
  - @graphql-tools/delegate@8.0.9
  - @graphql-tools/wrap@8.0.11

## 7.0.8

### Patch Changes

- Updated dependencies [b9684631]
- Updated dependencies [9ede806a]
- Updated dependencies [67691b78]
  - @graphql-tools/utils@8.1.0
  - @graphql-tools/delegate@8.0.8
  - @graphql-tools/wrap@8.0.10

## 7.0.7

### Patch Changes

- Updated dependencies [d47dcf42]
  - @graphql-tools/delegate@8.0.7
  - @graphql-tools/wrap@8.0.7

## 7.0.6

### Patch Changes

- Updated dependencies [ded29f3d]
  - @graphql-tools/delegate@8.0.6
  - @graphql-tools/wrap@8.0.6

## 7.0.5

### Patch Changes

- Updated dependencies [7fdef335]
  - @graphql-tools/delegate@8.0.5
  - @graphql-tools/wrap@8.0.5

## 7.0.4

### Patch Changes

- Updated dependencies [04830049]
  - @graphql-tools/utils@8.0.2
  - @graphql-tools/delegate@8.0.4
  - @graphql-tools/wrap@8.0.4

## 7.0.3

### Patch Changes

- Updated dependencies [b823dbaf]
  - @graphql-tools/utils@8.0.1
  - @graphql-tools/delegate@8.0.3
  - @graphql-tools/wrap@8.0.3

## 7.0.2

### Patch Changes

- Updated dependencies [d93945fa]
  - @graphql-tools/delegate@8.0.2
  - @graphql-tools/wrap@8.0.2

## 7.0.1

### Patch Changes

- c36defbe: fix(delegate): fix ESM import
- Updated dependencies [c36defbe]
  - @graphql-tools/delegate@8.0.1
  - @graphql-tools/wrap@8.0.1

## 7.0.0

### Major Changes

- af9a78de: BREAKING CHANGE
  - Now each loader handles glob patterns internally and returns an array of `Source` object instead
    of single `Source`

  - GraphQL Tag Pluck now respects code locations and returns graphql-js `Source` objects for each
    found code block

  - Thanks to the one above, `CodeFileLoader` now returns different `Source` objects for each found
    SDL code block.

- 614c08cc: BREAKING CHANGE
  - Remove `handleSDLAsync` and `handleSDLSync`; use `handleSDL` instead
  - Remove `useSSEForSubscription` and `useWebSocketLegacyProtocol`; use `subscriptionProtocol`
    instead
  - If introspection source is different than endpoint, use `endpoint` for remote execution source
  - Default HTTP Executor is renamed to `buildHTTPExecutor` with a new signature
  - `build*Subscriber` methods are renamed to `buildWSLegacyExecutor`, `buildWSExecutor` and
    `buildSSEExecutor` with new signatures
  - `getFetch` no longer takes `async` flag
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

- c0ca3190: BREAKING CHANGE
  - Remove Subscriber and use only Executor
  - - Now `Executor` can receive `AsyncIterable` and subscriptions will also be handled by
      `Executor`. This is a future-proof change for defer, stream and live queries
- 7d3e3006: BREAKING CHANGE
  - No more accept arrays or functions for `headers`

  NEW FEATURES
  - Respect `operationName` and `extensions`
  - Ability to get headers from `extensions.headers`

### Patch Changes

- a31f9593: enhance(url-loader): avoid doing extra work on loader level
- fd81e800: fix(url-loader): fix node support for EventSource
- Updated dependencies [af9a78de]
- Updated dependencies [7d3e3006]
- Updated dependencies [7d3e3006]
- Updated dependencies [9c26b847]
- Updated dependencies [7d3e3006]
- Updated dependencies [d53e3be5]
- Updated dependencies [7d3e3006]
- Updated dependencies [dae6dc7b]
- Updated dependencies [6877b913]
- Updated dependencies [c42e811d]
- Updated dependencies [7d3e3006]
- Updated dependencies [8c8d4fc0]
- Updated dependencies [c0ca3190]
- Updated dependencies [7d3e3006]
- Updated dependencies [aa43054d]
- Updated dependencies [7d3e3006]
- Updated dependencies [74581cf3]
- Updated dependencies [c0ca3190]
- Updated dependencies [982c8f53]
- Updated dependencies [7d3e3006]
- Updated dependencies [7d3e3006]
  - @graphql-tools/utils@8.0.0
  - @graphql-tools/delegate@8.0.0
  - @graphql-tools/wrap@8.0.0

## 6.10.1

### Patch Changes

- 491e77cf: enhance(url-loader): start legacy subscriptions connection lazily

## 6.10.0

### Minor Changes

- 20d2c7bc: feat(url-loader): multipart response support
- 20d2c7bc: feat(url-loader): ability to provide different subscriptionsEndpoint feat(url-loader):
  ability to provide headers factory that takes executionParams
- 77d63ab8: feat(url-loader): use fetch-event-source instead of sse-z

### Patch Changes

- Updated dependencies [20d2c7bc]
  - @graphql-tools/utils@7.9.0

## 6.9.0

### Minor Changes

- 854ce659: - Added support for legacy ws protocol
  - Ensured that headers are passed into ws connection params
- 947ccee8: feat(url-loader): ability to provide custom subscriptionsEndpoint

## 6.8.3

### Patch Changes

- 64663c45: chore(url-loader): Use compatible graphq-ws versioning

## 6.8.2

### Patch Changes

- 50bc2178: fix(url-loader): support newer cross-fetch

## 6.8.1

### Patch Changes

- f80ce4f4: enhance(url-loader/links): use new form-data that already supports streams

## 6.8.0

### Minor Changes

- c50deec5: chore(url-loader): bump graphql-ws version

## 6.7.1

### Patch Changes

- 298cd39e: fix(url-loader): do not fail multipart request when null variable given
- Updated dependencies [298cd39e]
  - @graphql-tools/utils@7.1.5

## 6.7.0

### Minor Changes

- cfe3e1f9: feat(url-loader): handle HTTP result as an SDL with handleAsSDL option

## 6.6.0

### Minor Changes

- 1ce1b9f7: feat(url-loader): support SSE for subscriptions

### Patch Changes

- 1ce1b9f7: fix(url-loader): fix issues with nonobject variables in multipart requests

## 6.5.0

### Minor Changes

- 4240a959: feat(url-loader): support graphql-ws and multipart requests and file upload

### Patch Changes

- Updated dependencies [4240a959]
- Updated dependencies [4240a959]
  - @graphql-tools/wrap@7.0.4
  - @graphql-tools/utils@7.1.4

## 6.4.0

### Minor Changes

- f9e72f2b: feat(url-loader): support loadSync

## 6.3.2

### Patch Changes

- 294dedda: fix(url-loader): fix typing mismatch
- Updated dependencies [294dedda]
- Updated dependencies [8133a907]
- Updated dependencies [2b6c813e]
  - @graphql-tools/delegate@7.0.1
  - @graphql-tools/utils@7.0.1

## 6.3.1

### Patch Changes

- Updated dependencies [be1a1575]
  - @graphql-tools/delegate@7.0.0
  - @graphql-tools/utils@7.0.0
  - @graphql-tools/wrap@7.0.0

## 6.3.0

### Minor Changes

- ead8c164: feat(url-loader): handle graphql sdl

## 6.2.4

### Patch Changes

- 533d6d53: Bump all packages to allow adjustments
- Updated dependencies [32c3c4f8]
- Updated dependencies [32c3c4f8]
- Updated dependencies [32c3c4f8]
- Updated dependencies [533d6d53]
  - @graphql-tools/wrap@6.2.4
  - @graphql-tools/utils@6.2.4
  - @graphql-tools/delegate@6.2.4
