import { ApiError, ApiErrorResponse } from "../../types/api";

const API_BASE_URL = "https://k8s.mectest.ru/test-app/";

let sessionToken: string | null = null;

export function setApiAuthToken(token: string | null) {
  sessionToken = token;
}

export class ApiRequestError extends Error implements ApiError {
  status: number;
  code: string;

  constructor({ status, code, message }: ApiError) {
    super(message);
    this.name = "ApiRequestError";
    this.status = status;
    this.code = code;
  }
}

type QueryValue = string | number | boolean | undefined;

export async function apiGet<T>(
  path: string,
  params?: Record<string, QueryValue>,
): Promise<T> {
  if (!sessionToken) {
    throw new ApiRequestError({
      status: 401,
      code: "SESSION_NOT_READY",
      message: "Session token is not available yet.",
    });
  }

  const normalizedPath = path.replace(/^\//, "");
  const url = new URL(normalizedPath, API_BASE_URL);

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        url.searchParams.set(key, String(value));
      }
    });
  }

  const response = await fetch(url.toString(), {
    headers: {
      Authorization: `Bearer ${sessionToken}`,
    },
  });

  const json = (await response.json()) as T | ApiErrorResponse;

  if (!response.ok) {
    const payload = json as ApiErrorResponse;

    throw new ApiRequestError({
      status: response.status,
      code: payload.error?.code ?? "UNKNOWN_ERROR",
      message: payload.error?.message ?? "Unexpected API error.",
    });
  }

  return json as T;
}
