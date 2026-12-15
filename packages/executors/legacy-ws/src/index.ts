import { defaultPrintFn, serializeExecutionRequest } from '@graphql-tools/executor-common';
import { DisposableExecutor, ExecutionRequest } from '@graphql-tools/utils';
import { fakePromise } from '@whatwg-node/promise-helpers';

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

export function buildWSLegacyExecutor(
  subscriptionsEndpoint: string,
  WebSocketImpl: typeof WebSocket = globalThis.WebSocket,
  options?: LegacyWSExecutorOpts,
): DisposableExecutor {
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

    const pullQueue: Array<(result: IteratorResult<any>) => void> = [];
    const pushQueue: Array<IteratorResult<any>> = [];
    let listening = true;
    let closed = false;

    function push(result: IteratorResult<any>) {
      if (pullQueue.length !== 0) {
        pullQueue.shift()!(result);
      } else {
        pushQueue.push(result);
      }
    }

    function pushValue(value: any) {
      push({ value, done: false });
    }

    function pushDone() {
      push({ value: undefined, done: true });
      listening = false;
    }

    // Third-arg client options are used by `ws`; ignored by standard WebSocket.
    const websocket = new (WebSocketImpl as any)(subscriptionsEndpoint, 'graphql-ws', {
      followRedirects: true,
      headers: options?.headers,
      rejectUnauthorized: options?.rejectUnauthorized ?? true,
      skipUTF8Validation: true,
    }) as WebSocket;

    function closeSocket(sendStop: boolean) {
      if (closed) {
        return;
      }
      closed = true;
      disposers.delete(disposeSocket);
      if (websocket.readyState === WebSocketImpl.OPEN) {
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
      websocket.close();
    }

    function endWithError(err: unknown) {
      if (closed) {
        return;
      }
      closeSocket(false);
      pushValue({ errors: [err] });
      pushDone();
    }

    const disposeSocket = () => {
      if (closed) {
        return;
      }
      closeSocket(false);
      pushDone();
    };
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
      );
    };

    websocket.onerror = event => {
      endWithError('error' in event ? (event as ErrorEvent).error : event);
    };

    websocket.onclose = () => {
      if (closed) {
        return;
      }
      closed = true;
      disposers.delete(disposeSocket);
      pushDone();
    };

    websocket.onmessage = event => {
      if (closed) {
        return;
      }
      let data: any;
      try {
        const raw =
          typeof event.data === 'string'
            ? event.data
            : Buffer.isBuffer(event.data) || typeof (event.data as any)?.toString === 'function'
              ? String((event.data as any).toString('utf-8'))
              : String(event.data);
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
              payload: serializeExecutionRequest({
                executionRequest: request,
                printFn: defaultPrintFn,
              }),
            }),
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
          pushValue(data.payload);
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
          pushDone();
          break;
        }
      }
    };

    const iterator: AsyncIterableIterator<any> = {
      next() {
        if (!listening) {
          return fakePromise({ value: undefined, done: true as const });
        }
        if (pushQueue.length !== 0) {
          return fakePromise(pushQueue.shift()!);
        }
        return new Promise(resolve => {
          pullQueue.push(resolve);
        });
      },
      return() {
        if (!closed) {
          closeSocket(true);
        }
        listening = false;
        pullQueue.length = 0;
        pushQueue.length = 0;
        return fakePromise({ value: undefined, done: true as const });
      },
      [Symbol.asyncIterator]() {
        return this;
      },
    };

    return iterator;
  };

  executor[Symbol.dispose] = () => {
    for (const dispose of [...disposers]) {
      dispose();
    }
  };

  return executor;
}
