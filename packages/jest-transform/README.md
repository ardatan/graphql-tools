# GraphQL Jest Transform

A Jest transformer to preprocess GraphQL Documents (operations, fragments and SDL)

    npm install @graphql-tools/jest-transform

In your `package.json`:

```json
{
  "jest": {
    "transform": {
      "\\.(gql|graphql)$": "@graphql-tools/jest-transform"
    }
  }
}
```

or `jest.config.js`:

```js
module.exports = {
  // ...
  transform: {
    '\\.(gql|graphql)$': '@graphql-tools/jest-transform'
  }
}
```

> How is it different from `jest-transform-graphql`? It doesn't use `graphql-tag/loader` under the
> hood but our own, more optimized and customisable `@graphql-tools/webpack-loader`. A `.graphql`
> file may export more than one named operation; see the webpack-loader README.

## Options

- noDescription (_default: false_) - removes descriptions
- esModule (_default: false_) - uses import and export statements instead of CommonJS
- namedExports (_default: true_) - same as `@graphql-tools/webpack-loader`; set to `false` to emit
  only the default document

```json
{
  "globals": {
    "graphql": {
      "noDescription": true
    }
  }
}
```
