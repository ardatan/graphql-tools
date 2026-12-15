---
'@graphql-tools/url-loader': minor
'@graphql-tools/executor-legacy-ws': minor
---

Subscriptions and the legacy WebSocket executor now default to `globalThis.WebSocket`. `ws` and `isomorphic-ws` are no longer runtime dependencies. Pass `webSocketImpl` when you need a custom client such as `ws` for Node-only upgrade options.
