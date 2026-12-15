---
"@graphql-tools/executor-legacy-ws": patch
---
<<<<<<< HEAD

`ws` and `isomorphic-ws` are no longer dependencies. The executor defaults to `globalThis.WebSocket` (Node 22+, Bun, browsers). Pass `webSocketImpl` when you need a custom client such as `ws` for Node-specific upgrade options.
=======
dependencies updates:
  - Removed dependency [`@types/ws@^8.18.2` ↗︎](https://www.npmjs.com/package/@types/ws/v/8.18.2) (from `dependencies`)
  - Removed dependency [`isomorphic-ws@^5.0.0` ↗︎](https://www.npmjs.com/package/isomorphic-ws/v/5.0.0) (from `dependencies`)
  - Removed dependency [`ws@^8.23.0` ↗︎](https://www.npmjs.com/package/ws/v/8.23.0) (from `dependencies`)
  - Added dependency [`ws@^8.23.2` ↗︎](https://www.npmjs.com/package/ws/v/8.23.2) (to `peerDependencies`)
>>>>>>> origin/dependabot/npm_and_yarn/actions-deps-faac2645be
