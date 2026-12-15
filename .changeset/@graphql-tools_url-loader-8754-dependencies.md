---
'@graphql-tools/url-loader': minor
---

Subscriptions default to `globalThis.WebSocket` instead of `isomorphic-ws` / `ws`. `ws` and `@types/ws` remain only as devDependencies for tests (`WebSocketServer`, `graphql-ws/use/ws`). Custom `webSocketImpl` still wins when provided. When HTTP `headers` are set on the graphql-ws path and no custom impl is passed, headers are forwarded to `@graphql-tools/executor-graphql-ws`. Also bumps `@graphql-tools/executor-graphql-ws` and `@graphql-tools/executor-http`.
