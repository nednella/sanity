import type { ClientPathsWithMethod, MaybeOptionalInit, MethodResponse, Middleware } from "openapi-fetch";
import type { HttpMethod, RequiredKeysOf } from "openapi-typescript-helpers";

import { type ApiClient, createApiClient } from "./client";
import { NetworkError } from "./error";
import type { paths } from "./v1";

export type WrappedApiClient = ReturnType<typeof createWrappedApiClient>;

const DEFAULT_TIMEOUT_MS = 10_000;

const unavailable: Middleware = {
  onError: ({ error }) => new NetworkError(error)
};

type ApiOptions = {
  middleware?: Middleware[];
  timeoutMs?: number;
};

// For callers without a UI of their own, such as the bot: every call either
// returns data or throws, and a server that never answers is told apart from
// one that answered with an error.
export function createWrappedApiClient(
  baseUrl: string,
  { middleware = [], timeoutMs = DEFAULT_TIMEOUT_MS }: ApiOptions = {}
) {
  const client = createApiClient(baseUrl);
  client.use(...middleware, timeout(timeoutMs), unavailable);

  return {
    delete: unwrapped(client, "delete"),
    get: unwrapped(client, "get"),
    patch: unwrapped(client, "patch"),
    post: unwrapped(client, "post"),
    put: unwrapped(client, "put")
  };
}

function timeout(ms: number): Middleware {
  return {
    onRequest: ({ request }) => new Request(request, { signal: AbortSignal.timeout(ms) })
  };
}

type Init<I> = RequiredKeysOf<I> extends never ? [I?] : [I];

// Failures throw, so a call that returns always has data. The raw client still
// types it as optional.
function unwrapped<M extends HttpMethod>(client: ApiClient, method: M) {
  return async <P extends ClientPathsWithMethod<ApiClient, M>, I extends MaybeOptionalInit<paths[P], M>>(
    url: P,
    ...init: Init<I>
  ) => {
    // The raw client cannot match these generics to its own overloads.
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    const { data } = await client.request(method, url, ...(init as unknown as never[]));
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    return data as MethodResponse<ApiClient, M, P, I>;
  };
}
