---
'@graphql-tools/url-loader': minor
---

`UrlLoader` accepts default options in its constructor. Their `headers` are merged with the headers
of each pointer, which win when the same header name is given in both (case-insensitive).

```ts
new UrlLoader({ headers: { 'user-agent': 'my-tool/1.0.0' } })
```
