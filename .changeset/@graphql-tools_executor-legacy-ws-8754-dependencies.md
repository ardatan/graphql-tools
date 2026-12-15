---
'@graphql-tools/executor-legacy-ws': minor
---

`ws` is no longer a hard runtime dependency. Prefer passing a `webSocketImpl`, or install optional peer `ws` when you need Node-specific options such as custom upgrade headers and `rejectUnauthorized`. `isomorphic-ws` was removed; Node 22+ and Bun can use `globalThis.WebSocket` for simple clients, while the legacy executor still loads `ws` when no impl is passed and the peer is installed.
