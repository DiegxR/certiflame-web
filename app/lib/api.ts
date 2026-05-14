export class ApiError extends Error {
  status?: number;
  data?: unknown;

  constructor(message: string, status?: number, data?: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

export async function fetchJson<T>(input: RequestInfo, init?: RequestInit): Promise<T> {
  const headers = new Headers(init?.headers);

  if (!headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(input, {
    ...init,
    headers,
  });

  const text = await response.text();
  let data: unknown = null;

  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = text;
    }
  }

  if (!response.ok) {
    const parsedData = typeof data === "object" && data !== null ? data as Record<string, unknown> : {};
    const message =
      typeof parsedData.message === "string"
        ? parsedData.message
        : typeof parsedData.error === "string"
        ? parsedData.error
        : response.statusText || "Error en la solicitud";

    throw new ApiError(message, response.status, data);
  }

  return data as T;
}

export function getApiErrorMessage(error: unknown, fallback = "Ocurrió un error en la operación."): string {
  if (error instanceof ApiError || error instanceof Error) {
    return error.message || fallback;
  }

  return String(error ?? fallback);
}
