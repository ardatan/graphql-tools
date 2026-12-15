import { print } from 'graphql';
import {
  DisposableExecutor,
  ExecutionRequest,
  observableToAsyncIterable,
} from '@graphql-tools/utils';

export enum LEGACY_WS {
  CONNECTION_INIT = 'connection_init',
  CONNECTION_ACK = 'connection_ack',
  CONNECTION_ERROR = 'connection_error',
  CONNECTION_KEEP_ALIVE = 'ka',
  START = 'start',
  STOP = 'stop',
  CONNECTION_TERMINATE = 'connection_terminate',
  DATA = 'data',
  ERROR = 'error',
  COMPLETE = 'complete',
}

/**
 * Minimal WebSocket constructor shape used by the legacy protocol executor.
 * Compatible with the `ws` package and with user-supplied polyfills.
 */
export interface LegacyWebSocket {
  readyState: number;
  send(data: string, callback?: (error?: Error) => void): void;
  terminate(): void;
  onopen: ((ev?: unknown) => void) | null;
  onerror: ((ev: { error?: Error } | Event) => void) | null;
  onclose: ((ev?: unknown) => void) | null;
  onmessage: ((ev: { data: { toString(encoding?: string): string } | string }) => void) | null;
}

export interface LegacyWebSocketConstructor {
  new (
    url: string,
    protocols?: string | string[],
    options?: Record<string, unknown>,
  ): LegacyWebSocket;
  readonly OPEN: number;
}

export interface LegacyWSExecutorOpts {
  connectionParams?: Record<string, unknown> | (() => Record<string, unknown>);
  headers?: Record<string, any>;
  /**
   * Whether to reject unauthorized TLS certificates when connecting over `wss://`.
   * Defaults to `true`. Set to `false` only for trusted environments that use
   * self-signed certificates (for example local development).
   */
  rejectUnauthorized?: boolean;
}

function isConnectionParamsRecord(value: unknown): value is Record<string, unknown> {
  return value != null && typeof value === 'object' && !Array.isArray(value);
}

const WS_MISSING_ERROR =
  '@graphql-tools/executor-legacy-ws needs the "ws" package when no webSocketImpl is provided. Install it with `npm install ws`, or pass a WebSocket constructor as the second argument to buildWSLegacyExecutor.';

/**
 * Resolves the WebSocket implementation for the legacy protocol.
 * Prefers an explicit constructor; otherwise lazily loads optional peer `ws`.
 */
export function resolveLegacyWebSocketImpl(
  WebSocketImpl?: LegacyWebSocketConstructor | null,
): LegacyWebSocketConstructor {
  if (WebSocketImpl != null) {
    return WebSocketImpl;
  }
  try {
    // Optional peer. Keep the module id a plain string so Node can resolve it,
    // while bundlers that mark `ws` external still work for browser builds that
    // always pass webSocketImpl instead.
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const loaded = require('ws') as
      LegacyWebSocketConstructor | { default: LegacyWebSocketConstructor };
    return typeof loaded === 'function' ? loaded : loaded.default;
  } catch (error) {
    const err = new Error(WS_MISSING_ERROR);
    (err as Error & { cause?: unknown }).cause = error;
    throw err;
  }
}

export function buildWSLegacyExecutor(
  subscriptionsEndpoint: string,
  WebSocketImpl?: LegacyWebSocketConstructor | null,
  options?: LegacyWSExecutorOpts,
): DisposableExecutor {
  const SocketImpl = resolveLegacyWebSocketImpl(WebSocketImpl);
  const disposers = new Set<() => void>();
  let operationSeq = 0;

  function baseConnectionParams(): Record<string, unknown> {
    const connectionParams = options?.connectionParams;
    if (typeof connectionParams === 'function') {
      const resolved = connectionParams();
      return isConnectionParamsRecord(resolved) ? { ...resolved } : {};
    }
    if (isConnectionParamsRecord(connectionParams)) {
      return { ...connectionParams };
    }
    return {};
  }

  function requestConnectionParams(request: ExecutionRequest): Record<string, unknown> {
    const fromExtensions = request.extensions?.['connectionParams'];
    return isConnectionParamsRecord(fromExtensions) ? { ...fromExtensions } : {};
  }

  const executor: DisposableExecutor = function legacyExecutor(request: ExecutionRequest) {
    // Bound to this execution only. A later request must not inherit keys it omits.
    const connectionParams = {
      ...baseConnectionParams(),
      ...requestConnectionParams(request),
    };
    operationSeq += 1;
    const id = `${operationSeq.toString(36)}-${Math.random().toString(36).slice(2)}`;

    return observableToAsyncIterable({
      subscribe(observer) {
        let closed = false;
        const websocket = new SocketImpl(subscriptionsEndpoint, 'graphql-ws', {
          followRedirects: true,
          headers: options?.headers,
          rejectUnauthorized: options?.rejectUnauthorized ?? true,
          skipUTF8Validation: true,
        });

        function closeSocket(sendStop: boolean) {
          if (closed) {
            return;
          }
          closed = true;
          disposers.delete(disposeSocket);
          if (websocket.readyState === SocketImpl.OPEN) {
            if (sendStop) {
              websocket.send(
                JSON.stringify({
                  type: LEGACY_WS.STOP,
                  id,
                }),
              );
            }
            websocket.send(
              JSON.stringify({
                type: LEGACY_WS.CONNECTION_TERMINATE,
              }),
            );
          }
          websocket.terminate();
        }

        function endWithError(err: unknown) {
          if (closed) {
            return;
          }
          closeSocket(false);
          observer.error(err as Error);
          observer.complete();
        }

        function disposeSocket() {
          if (closed) {
            return;
          }
          closeSocket(false);
          observer.complete();
        }

        disposers.add(disposeSocket);

        websocket.onopen = () => {
          if (closed) {
            return;
          }
          websocket.send(
            JSON.stringify({
              type: LEGACY_WS.CONNECTION_INIT,
              payload: connectionParams,
            }),
            (error: any) => {
              if (error) {
                endWithError(error);
              }
            },
          );
        };

        websocket.onerror = event => {
          endWithError('error' in event ? event.error : event);
        };

        websocket.onclose = () => {
          if (closed) {
            return;
          }
          closed = true;
          disposers.delete(disposeSocket);
          observer.complete();
        };

        websocket.onmessage = event => {
          if (closed) {
            return;
          }
          let data: any;
          try {
            const raw = typeof event.data === 'string' ? event.data : event.data.toString('utf-8');
            data = JSON.parse(raw);
          } catch (error) {
            endWithError(error);
            return;
          }
          switch (data.type) {
            case LEGACY_WS.CONNECTION_ACK: {
              websocket.send(
                JSON.stringify({
                  type: LEGACY_WS.START,
                  id,
                  payload: {
                    query: print(request.document),
                    variables: request.variables,
                    operationName: request.operationName,
                  },
                }),
                (error: any) => {
                  if (error) {
                    endWithError(error);
                  }
                },
              );
              break;
            }
            case LEGACY_WS.CONNECTION_ERROR: {
              endWithError(data.payload);
              break;
            }
            case LEGACY_WS.CONNECTION_KEEP_ALIVE: {
              break;
            }
            case LEGACY_WS.DATA: {
              if (data.id !== id) {
                break;
              }
              observer.next(data.payload);
              break;
            }
            case LEGACY_WS.ERROR: {
              if (data.id !== id) {
                break;
              }
              endWithError(data.payload);
              break;
            }
            case LEGACY_WS.COMPLETE: {
              if (data.id !== id) {
                break;
              }
              closeSocket(false);
              observer.complete();
              break;
            }
          }
        };

        return {
          unsubscribe: () => {
            closeSocket(true);
          },
        };
      },
    });
  };

  executor[Symbol.dispose] = () => {
    for (const disposeSocket of [...disposers]) {
      disposeSocket();
    }
  };

  return executor;
}
