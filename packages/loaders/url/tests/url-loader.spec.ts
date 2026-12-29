import '../../../testing/to-be-similar-gql-doc';
import http from 'http';
import { AddressInfo } from 'net';
import {
  getIntrospectionQuery,
  getOperationAST,
  introspectionFromSchema,
  parse,
  print,
} from 'graphql';
import { createHandler } from 'graphql-sse/lib/use/http';
import { useServer } from 'graphql-ws/use/ws';
import { SubscriptionServer } from 'subscriptions-transport-ws';
import { WebSocketServer } from 'ws';
import { execute, isIncrementalResult, subscribe } from '@graphql-tools/executor';
import type { AsyncFetchFn, SyncFetchFn, SyncResponse } from '@graphql-tools/executor-http';
import { loadSchema } from '@graphql-tools/load';
import { ExecutionResult, printSchemaWithDirectives } from '@graphql-tools/utils';
import { Headers, Response } from '@whatwg-node/fetch';
import { defaultAsyncFetch } from '../src/defaultAsyncFetch.js';
import { SubscriptionProtocol, UrlLoader } from '../src/index.js';
import {
  assertAsyncIterable,
  assertNonMaybe,
  testSchema,
  testTypeDefs,
  testUrl,
} from './test-utils';

describe('Schema URL Loader', () => {
  const loader = new UrlLoader();

  let httpServer: http.Server;

  afterEach(async () => {
    if (httpServer !== undefined) {
      httpServer.closeAllConnections();
      await new Promise<void>(resolve => httpServer.close(() => resolve()));
    }
  });

  it('Should throw an error when introspection is not valid', async () => {
    const brokenData = { data: {} };

    expect.assertions(1);

    try {
      await loader.load(testUrl, {
        customFetch: async () => {
          return new Response(JSON.stringify(brokenData));
        },
      });
    } catch (e: any) {
      expect(e.message).toBe(
        'Could not obtain introspection result, received the following as response; \n { data: {} }',
      );
    }
  });

  it('Should return a valid schema when request is valid', async () => {
    const [source] = await loader.load(testUrl, {
      customFetch: async () => {
        return new Response(
          JSON.stringify({
            data: introspectionFromSchema(testSchema),
          }),
        );
      },
    });
    assertNonMaybe(source.schema);
    expect(printSchemaWithDirectives(source.schema)).toBeSimilarGqlDoc(testTypeDefs);
  });

  it('Should pass default headers', async () => {
    let headers: HeadersInit = {};
    const customFetch: AsyncFetchFn = async (_, opts) => {
      headers = opts?.headers || {};
      return new Response(
        JSON.stringify({
          data: introspectionFromSchema(testSchema),
        }),
      );
    };

    const [source] = await loader.load(testUrl, {
      customFetch,
    });

    expect(source).toBeDefined();
    assertNonMaybe(source.schema);
    expect(printSchemaWithDirectives(source.schema)).toBeSimilarGqlDoc(testTypeDefs);

    expect(
      Array.isArray(headers['accept']) ? headers['accept'].join(',') : headers['accept'],
    ).toContain(`application/json`);
  });

  it('Should pass extra headers when they are specified as object', async () => {
    let headers: HeadersInit = {};
    const customFetch: AsyncFetchFn = async (_, opts) => {
      headers = opts?.headers || {};
      return new Response(
        JSON.stringify({
          data: introspectionFromSchema(testSchema),
        }),
      );
    };

    const [source] = await loader.load(testUrl, {
      headers: { auth: '1' },
      customFetch,
    });

    expect(source).toBeDefined();
    assertNonMaybe(source.schema);
    expect(printSchemaWithDirectives(source.schema)).toBeSimilarGqlDoc(testTypeDefs);

    expect(
      Array.isArray(headers['accept']) ? headers['accept'].join(',') : headers['accept'],
    ).toContain(`application/json`);
    expect(headers['auth']).toContain(`1`);
  });

  describe('default options', () => {
    let headers: Headers;
    const customFetch: AsyncFetchFn = async (_, opts) => {
      headers = new Headers(opts?.headers);
      return new Response(JSON.stringify({ data: introspectionFromSchema(testSchema) }));
    };

    it('sends default headers', async () => {
      const defaultsLoader = new UrlLoader({ headers: { 'user-agent': 'my-tool/1.0.0' } });
      await defaultsLoader.load(testUrl, { customFetch });
      expect(headers.get('user-agent')).toBe('my-tool/1.0.0');
    });

    it('merges default headers with headers of the pointer', async () => {
      const defaultsLoader = new UrlLoader({
        headers: { 'User-Agent': 'my-tool/1.0.0', 'x-default': 'default' },
      });
      await defaultsLoader.load(testUrl, {
        customFetch,
        headers: { 'user-agent': 'custom', auth: '1' },
      });
      expect(headers.get('user-agent')).toBe('custom');
      expect(headers.get('x-default')).toBe('default');
      expect(headers.get('auth')).toBe('1');
    });

    it('merges headers given as functions', async () => {
      const defaultsLoader = new UrlLoader({ headers: () => ({ 'user-agent': 'my-tool/1.0.0' }) });
      await defaultsLoader.load(testUrl, { customFetch, headers: () => ({ auth: '1' }) });
      expect(headers.get('user-agent')).toBe('my-tool/1.0.0');
      expect(headers.get('auth')).toBe('1');
    });

    it.each([null, undefined])('ignores a headers function that returns %s', async empty => {
      const defaultsLoader = new UrlLoader({ headers: { 'user-agent': 'my-tool/1.0.0' } });
      await defaultsLoader.load(testUrl, { customFetch, headers: () => empty });
      expect(headers.get('user-agent')).toBe('my-tool/1.0.0');

      const emptyDefaultsLoader = new UrlLoader({ headers: () => empty });
      await emptyDefaultsLoader.load(testUrl, { customFetch, headers: { auth: '1' } });
      expect(headers.get('auth')).toBe('1');

      const [source] = await loader.load('http://localhost:3000/schema.graphql', {
        headers: () => empty,
        customFetch: async (_, opts) => {
          expect(opts?.headers).toBeUndefined();
          return new Response(testTypeDefs);
        },
      });
      expect(source.document).toBeDefined();
    });

    it('calls a default headers function once per request', async () => {
      const headersFn = jest.fn(() => ({ 'user-agent': 'my-tool/1.0.0' }));
      const defaultsLoader = new UrlLoader({ headers: headersFn });
      await defaultsLoader.load(testUrl, { customFetch });
      expect(headersFn).toHaveBeenCalledTimes(1);
      expect(headers.get('user-agent')).toBe('my-tool/1.0.0');
    });

    it('keeps default headers when loadSchema is given headers per pointer', async () => {
      await loadSchema(
        { [testUrl]: { headers: { auth: '1' } } },
        {
          loaders: [new UrlLoader({ headers: { 'user-agent': 'my-tool/1.0.0' } })],
          customFetch,
        },
      );
      expect(headers.get('user-agent')).toBe('my-tool/1.0.0');
      expect(headers.get('auth')).toBe('1');
    });

    it('uses default options in executors', async () => {
      const defaultsLoader = new UrlLoader({
        customFetch,
        headers: { 'user-agent': 'my-tool/1.0.0' },
      });
      await defaultsLoader.getExecutorAsync(testUrl)({ document: parse('{ __typename }') });
      expect(headers.get('user-agent')).toBe('my-tool/1.0.0');
    });

    it('uses the endpoint given to the executor getters over a default endpoint', async () => {
      const urls: string[] = [];
      const asyncFetch: AsyncFetchFn = async url => {
        urls.push(url);
        return new Response(JSON.stringify({ data: { __typename: 'Query' } }));
      };
      const syncFetch: SyncFetchFn = url => {
        urls.push(url);
        const body = JSON.stringify({ data: { __typename: 'Query' } });
        return {
          status: 200,
          headers: new Headers({ 'content-type': 'application/json' }),
          json: () => JSON.parse(body),
          text: () => body,
        } as SyncResponse;
      };
      const document = parse('{ __typename }');
      const otherUrl = 'http://localhost:3000/other';
      await new UrlLoader({ endpoint: otherUrl, customFetch: asyncFetch }).getExecutorAsync(
        testUrl,
      )({ document });
      new UrlLoader({ endpoint: otherUrl, customFetch: syncFetch }).getExecutorSync(testUrl)({
        document,
      });
      expect(urls).toEqual([testUrl, testUrl]);
    });
  });

  it('Should utilize extra introspection options', async () => {
    const introspectionOptions = {
      descriptions: false,
    };
    const customFetch: AsyncFetchFn = async (_, opts) => {
      const receivedBody = JSON.parse(opts?.body?.toString() || '{}');
      const receivedAST = parse(receivedBody.query, {
        noLocation: true,
      });
      const expectedAST = parse(getIntrospectionQuery(introspectionOptions), {
        noLocation: true,
      });
      expect(receivedAST).toMatchObject(expectedAST);
      return new Response(
        JSON.stringify({
          data: introspectionFromSchema(testSchema, introspectionOptions),
        }),
      );
    };

    const [source] = await loader.load(testUrl, {
      ...introspectionOptions,
      customFetch,
    });

    expect(source).toBeDefined();
    assertNonMaybe(source.schema);
    expect(source.schema.getQueryType()!.description).toBeUndefined();
  });

  it('should handle useGETForQueries correctly', async () => {
    const customFetch: AsyncFetchFn = async (url, opts) => {
      expect(opts?.method).toBe('GET');
      const { searchParams } = new URL(url.toString());
      const receivedQuery = searchParams.get('query')!;
      const receivedAST = parse(receivedQuery, {
        noLocation: true,
      });
      const receivedOperationName = searchParams.get('operationName');
      const receivedVariables = JSON.parse(searchParams.get('variables') || '{}');
      const operationAST = getOperationAST(receivedAST, receivedOperationName);
      expect(operationAST?.operation).toBe('query');
      const responseBody = JSON.stringify(
        await execute({
          schema: testSchema,
          document: receivedAST,
          operationName: receivedOperationName,
          variableValues: receivedVariables,
        }),
      );
      return new Response(responseBody);
    };

    const [source] = await loader.load(testUrl, {
      descriptions: false,
      useGETForQueries: true,
      customFetch,
    });

    const testVariableValue = 'A';

    assertNonMaybe(source.schema);
    const result = await execute({
      schema: source.schema,
      document: parse(/* GraphQL */ `
        query TestQuery($testVariable: String) {
          a(testVariable: $testVariable)
        }
      `),
      variableValues: {
        testVariable: testVariableValue,
      },
    });

    if (isIncrementalResult(result)) throw Error('result is incremental');

    expect(result?.errors).toBeFalsy();

    expect(result?.data?.['a']).toBe(testVariableValue);

    // 2 requests done; one for introspection and second for the actual query
    expect.assertions(6);
  });

  it('should respect dynamic values given in extensions', async () => {
    const customFetch: AsyncFetchFn = async (info, init) => {
      expect(info.toString()).toBe('DYNAMIC_ENDPOINT');
      expect(new Headers(init?.headers).get('TEST_HEADER')).toBe('TEST_HEADER_VALUE');
      return new Response(
        JSON.stringify({
          data: introspectionFromSchema(testSchema),
        }),
      );
    };

    const executor = loader.getExecutorAsync('SOME_ENDPOINT', {
      customFetch,
    });
    await executor({
      document: parse(getIntrospectionQuery()),
      extensions: {
        endpoint: 'DYNAMIC_ENDPOINT',
        headers: {
          TEST_HEADER: 'TEST_HEADER_VALUE',
        },
      },
    });
    expect.assertions(2);
  });

  it('Should preserve "ws" and "http" in the middle of a pointer', async () => {
    const address = {
      host: 'http://foo.ws:8080',
      path: '/graphql',
    };
    const url = address.host + address.path;
    const customFetch: AsyncFetchFn = async url => {
      const urlObj = new URL(url.toString());
      expect(urlObj.protocol).toBe('http:');
      expect(urlObj.hostname).toBe('foo.ws');
      expect(urlObj.port).toBe('8080');
      expect(urlObj.pathname).toBe('/graphql');
      return new Response(
        JSON.stringify({
          data: introspectionFromSchema(testSchema),
        }),
      );
    };

    await loader.load(url, {
      customFetch,
    });
    expect.assertions(4);
  });

  it('Should replace ws:// with http:// in buildAsyncExecutor', async () => {
    const address = {
      host: 'ws://foo:8080',
      path: '/graphql',
    };
    const customFetch: AsyncFetchFn = async url => {
      const urlObj = new URL(url.toString());
      expect(urlObj.protocol).toBe('http:');
      expect(urlObj.hostname).toBe('foo');
      expect(urlObj.port).toBe('8080');
      expect(urlObj.pathname).toBe('/graphql');
      return new Response(
        JSON.stringify({
          data: introspectionFromSchema(testSchema),
        }),
      );
    };

    const url = address.host + address.path;
    await loader.load(url, {
      customFetch,
    });
    expect.assertions(4);
  });

  it('Should replace wss:// with https:// in buildAsyncExecutor', async () => {
    const address = {
      host: 'wss://foo:8080',
      path: '/graphql',
    };
    const url = address.host + address.path;
    const customFetch: AsyncFetchFn = async url => {
      const urlObj = new URL(url.toString());
      expect(urlObj.protocol).toBe('https:');
      expect(urlObj.hostname).toBe('foo');
      expect(urlObj.port).toBe('8080');
      expect(urlObj.pathname).toBe('/graphql');
      return new Response(
        JSON.stringify({
          data: introspectionFromSchema(testSchema),
        }),
      );
    };

    await loader.load(url, {
      customFetch,
    });
    expect.assertions(4);
  });
  it('should handle .graphql files', async () => {
    const testHost = 'http://localhost:3000';
    const testPath = '/schema.graphql';
    const [result] = await loader.load(testHost + testPath, {
      customFetch: async () => {
        return new Response(testTypeDefs);
      },
    });

    assertNonMaybe(result.document);
    expect(print(result.document)).toBeSimilarGqlDoc(testTypeDefs);
  });

  it('should handle .graphqls files', async () => {
    const testHost = 'http://localhost:3000';
    const testPath = '/schema.graphqls';
    const [result] = await loader.load(testHost + testPath, {
      customFetch: async () => {
        return new Response(testTypeDefs);
      },
    });

    assertNonMaybe(result.document);
    expect(print(result.document)).toBeSimilarGqlDoc(testTypeDefs);
  });

  it("should handle results with handleAsSDL option even if it doesn't end with .graphql", async () => {
    const testHost = 'http://localhost:3000';
    const testPath = '/sdl';

    const [result] = await loader.load(testHost + testPath, {
      handleAsSDL: true,
      customFetch: async () => {
        return new Response(testTypeDefs);
      },
    });

    assertNonMaybe(result.document);
    expect(print(result.document)).toBeSimilarGqlDoc(testTypeDefs);
  });
  it('leaves webSocketImpl unset by default so graphql-ws uses globalThis.WebSocket', () => {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const syncImport = (moduleName: string) => require(moduleName);
    expect(loader.getWebSocketImpl(syncImport, {})).toBeUndefined();
  });

  it('honors an explicit webSocketImpl override', () => {
    class CustomSocket {}
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const syncImport = (moduleName: string) => require(moduleName);
    expect(
      loader.getWebSocketImpl(syncImport, {
        webSocketImpl: CustomSocket as any,
      }),
    ).toBe(CustomSocket);
  });

  it('should handle subscriptions - new graphql-ws', async () => {
    const testUrl = 'http://localhost:8081/graphql';
    const [{ schema }] = await loader.load(testUrl, {
      customFetch: async () =>
        new Response(
          JSON.stringify({
            data: introspectionFromSchema(testSchema),
          }),
          {
            headers: {
              'content-type': 'application/json',
            },
          },
        ),
      subscriptionsProtocol: SubscriptionProtocol.WS,
    });

    httpServer = http.createServer(function weServeSocketsOnly(_, res) {
      res.writeHead(404);
      res.end();
    });

    const wsServer = new WebSocketServer({
      server: httpServer,
      path: '/graphql',
    });

    const subscriptionServer = useServer(
      {
        schema: testSchema, // from the previous step
        execute: execute as any,
        subscribe: subscribe as any,
      },
      wsServer,
    );

    await new Promise<void>(resolve => httpServer.listen(8081, resolve));
    assertNonMaybe(schema);
    const asyncIterator = (await subscribe({
      schema,
      document: parse(/* GraphQL */ `
        subscription TestMessage {
          testMessage {
            number
          }
        }
      `),
      contextValue: {},
    })) as AsyncIterableIterator<ExecutionResult>;

    assertAsyncIterable(asyncIterator);

    async function getNextResult() {
      const result = await asyncIterator.next();
      expect(result?.done).toBeFalsy();
      return result?.value?.data?.testMessage?.number;
    }

    expect(await getNextResult()).toBe(0);
    expect(await getNextResult()).toBe(1);
    expect(await getNextResult()).toBe(2);

    await asyncIterator.return!();
    await subscriptionServer.dispose();
  });
  it('should handle subscriptions - legacy subscriptions-transport-ws', async () => {
    const testUrl = 'http://localhost:8081/graphql';
    const [{ schema }] = await loader.load(testUrl, {
      customFetch: async () =>
        new Response(
          JSON.stringify({
            data: introspectionFromSchema(testSchema),
          }),
          {
            headers: {
              'content-type': 'application/json',
            },
          },
        ),
      subscriptionsProtocol: SubscriptionProtocol.LEGACY_WS,
    });

    httpServer = http.createServer(function weServeSocketsOnly(_, res) {
      res.writeHead(404);
      res.end();
    });

    await new Promise<void>(resolve => httpServer.listen(8081, resolve));

    const subscriptionServer = SubscriptionServer.create(
      {
        schema: testSchema,
        execute: execute as any,
        subscribe: subscribe as any,
      },
      {
        server: httpServer,
        path: '/graphql',
      },
    );
    assertNonMaybe(schema);
    const asyncIterator = (await subscribe({
      schema,
      document: parse(/* GraphQL */ `
        subscription TestMessage {
          testMessage {
            number
          }
        }
      `),
      contextValue: {},
    })) as AsyncIterableIterator<ExecutionResult>;

    assertAsyncIterable(asyncIterator);

    async function getNextResult() {
      const result = await asyncIterator.next();
      expect(result?.done).toBeFalsy();
      return result?.value?.data?.testMessage?.number;
    }

    expect(await getNextResult()).toBe(0);
    expect(await getNextResult()).toBe(1);
    expect(await getNextResult()).toBe(2);

    await asyncIterator.return!();
    subscriptionServer.close();
  });
  it('should handle subscriptions - graphql-sse', async () => {
    httpServer = http.createServer(
      createHandler({
        schema: testSchema,
      }),
    );
    await new Promise<void>(resolve => httpServer.listen(0, resolve));

    const port = (httpServer.address() as AddressInfo).port;

    const testUrl = `http://localhost:${port}/graphql`;
    const customFetch: AsyncFetchFn = async (url, options) => {
      if (String(options?.body).includes('IntrospectionQuery')) {
        return Response.json({
          data: introspectionFromSchema(testSchema),
        });
      }
      return defaultAsyncFetch(url, options);
    };

    const [{ schema }] = await loader.load(testUrl, {
      customFetch,
      subscriptionsProtocol: SubscriptionProtocol.GRAPHQL_SSE,
    });
    assertNonMaybe(schema);
    const asyncIterable = (await subscribe({
      schema,
      document: parse(/* GraphQL */ `
        subscription TestMessage {
          testMessage {
            number
          }
        }
      `),
      contextValue: {},
    })) as AsyncIterable<ExecutionResult<any>>;

    assertAsyncIterable(asyncIterable);

    let i = 0;
    for await (const result of asyncIterable) {
      expect(result?.data?.testMessage?.number).toBe(i);
      i++;
    }

    expect(i).toBe(3);
  });
  it('should handle aliases properly', async () => {
    const customFetch: AsyncFetchFn = async (_, options) => {
      const bodyStr = String(options?.body);
      if (bodyStr.includes('IntrospectionQuery')) {
        return Response.json({
          data: introspectionFromSchema(testSchema),
        });
      }
      const body = JSON.parse(bodyStr);
      const result = await execute({
        schema: testSchema,
        document: parse(body.query),
        variableValues: body.variables,
        operationName: body.operationName,
      });
      return Response.json(result);
    };
    const schema = await loadSchema(`http://0.0.0.0:8081/graphql`, {
      loaders: [loader],
      customFetch,
    });
    const document = parse(/* GraphQL */ `
      query TestQuery {
        b: a
        foo: complexField(complexArg: { id: "FOO" }) {
          id
          bar: complexChildren(complexChildArg: { id: "BAR" }) {
            id
          }
        }
      }
    `);
    const result: any = await execute({
      schema,
      document,
    });
    expect(result?.data?.['b']).toBe('a');
    expect(result?.data?.['foo']?.id).toBe('FOO');
    expect(result?.data?.['foo']?.bar?.[0]?.id).toBe('BAR');
  });
  it('should return errors correctly if fetch fails', async () => {
    const executor = loader.getExecutorAsync('http://test.test/graphql');

    const result = await executor({
      document: parse(/* GraphQL */ `
        query TestQuery {
          a
        }
      `),
    });
    expect(result).toEqual({
      errors: expect.any(Array),
    });
  });
  it('should not accept invalid protocols', async () => {
    const testUrl = 'myprotocol://localhost:8081/graphql';
    const result = await loader.load(testUrl, {});
    expect(result).toEqual([]);
  });
  it('should expose response details in extensions', async () => {
    const query = `{hello}`;
    const data = { hello: 'world' };
    const headers = { 'x-custom-header': 'CustomValue' };
    const status = 201;
    const statusText = 'Created';
    const responseBody = { data };

    const customFetch: AsyncFetchFn = async () => {
      return Response.json(responseBody, {
        headers,
        status,
        statusText,
      });
    };

    const executor = loader.getExecutorAsync(testUrl, {
      customFetch,
      exposeHTTPDetailsInExtensions: true,
    });

    const res = await executor({
      document: parse(query, { noLocation: true }),
    });

    expect(res).toEqual({
      data,
      extensions: {
        request: {
          body: '{"query":"{hello}"}',
          method: 'POST',
        },
        response: {
          status,
          statusText,
          headers: expect.objectContaining(headers),
          body: expect.objectContaining({
            data,
          }),
        },
      },
    });
    const parsedRequestBody = JSON.parse((res as any).extensions.request.body);
    expect(parsedRequestBody).toMatchObject({
      query: expect.stringContaining('hello'),
    });
  });
});
