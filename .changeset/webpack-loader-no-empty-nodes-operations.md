---
'@graphql-tools/webpack-loader': patch
---

Apply `noEmptyNodes` to operations and fragments as well as SDL documents. Empty `arguments`, `directives`, and `variableDefinitions` are stripped from the emitted AST when the option is set. The default stays `false`.
