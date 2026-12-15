---
'@graphql-tools/url-loader': minor
---

Subscriptions default to `globalThis.WebSocket` instead of `isomorphic-ws` / `ws`. `ws` and `@types/ws` are only kept as devDependencies for tests (`WebSocketServer`, `graphql-ws/use/ws`). Custom `webSocketImpl` still wins when provided. When HTTP `headers` are set on the graphql-ws path and no custom impl is passed, headers are forwarded to `@graphql-tools/executor-graphql-ws` so its upgrade-header wrapper can apply. `LEGACY_WS` still uses `@graphql-tools/executor-legacy-ws`, which optionally loads peer `ws` for Node-specific options. Also bumps `@graphql-tools/executor-graphql-ws` and `@graphql-tools/executor-http`.
