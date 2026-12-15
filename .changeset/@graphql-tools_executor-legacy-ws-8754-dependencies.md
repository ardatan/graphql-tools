---
'@graphql-tools/executor-legacy-ws': minor
---

`ws` and `isomorphic-ws` are no longer dependencies. The executor defaults to `globalThis.WebSocket` (Node 22+, Bun, browsers). Pass `webSocketImpl` when you need a custom client such as `ws` for Node-specific upgrade options.
