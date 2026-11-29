// oxlint-disable max-classes-per-file -- the error types of the client
import type { components } from "./v1";

type ErrorBody = Partial<components["schemas"]["ErrorResponse"]>;

// Every failure a caller sees is an Error, so it can be handled without first
// working out what it was handed. The message is written by the server for
// people to read, so a caller shows it as it is. Code and status are for a
// caller that has to act differently, not to write its own text.
class ApiError extends Error {
  static async from(response: Response) {
    return new ApiError(response, await parseBody(response));
  }

  readonly body: unknown;
  readonly code: string | undefined;
  readonly status: number;

  private constructor(response: Response, body: unknown) {
    // The server sends every error in this shape.
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    const { code, message } = (body ?? {}) as ErrorBody;
    super(message ?? response.statusText);
    this.name = "ApiError";
    this.body = body;
    this.code = code;
    this.status = response.status;
  }
}

class NetworkError extends Error {
  constructor(cause: unknown) {
    super("network_error", { cause });
    this.name = "NetworkError";
  }
}

function isApiError(error: unknown, status: number): error is ApiError {
  return error instanceof ApiError && error.status === status;
}

// A failed response is not always JSON: a proxy or a crashed server can answer
// with anything.
async function parseBody(response: Response) {
  try {
    return await response.clone().json();
  } catch {
    return null;
  }
}

export { ApiError, NetworkError, isApiError };
