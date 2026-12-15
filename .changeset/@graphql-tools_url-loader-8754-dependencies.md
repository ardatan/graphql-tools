---
"@graphql-tools/url-loader": patch
---
<<<<<<< HEAD

Subscriptions default to `globalThis.WebSocket` instead of `isomorphic-ws` / `ws`. `ws` and `@types/ws` remain only as devDependencies for tests (`WebSocketServer`, `graphql-ws/use/ws`). Custom `webSocketImpl` still wins when provided. When HTTP `headers` are set on the graphql-ws path and no custom impl is passed, headers are forwarded to `@graphql-tools/executor-graphql-ws`. Also bumps `@graphql-tools/executor-graphql-ws` and `@graphql-tools/executor-http`.
=======
dependencies updates:
  - Updated dependency [`@graphql-tools/executor-graphql-ws@^4.0.3` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-graphql-ws/v/4.0.3) (from `^4.0.0`, in `dependencies`)
  - Updated dependency [`@graphql-tools/executor-http@^4.1.0` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-http/v/4.1.0) (from `^4.0.0`, in `dependencies`)
  - Removed dependency [`@types/ws@^8.18.2` ↗︎](https://www.npmjs.com/package/@types/ws/v/8.18.2) (from `dependencies`)
  - Removed dependency [`isomorphic-ws@^5.0.0` ↗︎](https://www.npmjs.com/package/isomorphic-ws/v/5.0.0) (from `dependencies`)
  - Removed dependency [`ws@^8.23.0` ↗︎](https://www.npmjs.com/package/ws/v/8.23.0) (from `dependencies`)
>>>>>>> origin/dependabot/npm_and_yarn/actions-deps-faac2645be
