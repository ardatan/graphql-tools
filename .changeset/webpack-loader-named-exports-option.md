---
'@graphql-tools/webpack-loader': patch
'@graphql-tools/jest-transform': patch
---

Add a `namedExports` option (default `true`) to `@graphql-tools/webpack-loader`. Set it to `false` to emit only the default document and skip the inlined helpers that build named operation exports, which keeps bundle size down when you only import the default. `@graphql-tools/jest-transform` accepts the same option through `globals.graphql`.
