import { toast } from "sonner";
import { getSiteConfig } from "~/lib/utils";

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export interface ApiOptions {
  method?: "GET" | "POST";
  body?: unknown;
  token?: string | null;
}

export const apiRequest = async <T>(
  path: string,
  { method = "GET", body, token }: ApiOptions = {}
): Promise<T> => {
  const { API_BASE_URL } = getSiteConfig();

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError("Could not reach the server. Please try again.", 0);
  }

  const data = await response.json().catch(() => null);

  if (!response.ok || !data) {
    throw new ApiError(
      data?.message || data?.error || "Something went wrong. Please try again.",
      response.status
    );
  }

  return data.data as T;
};

export const isUnauthorized = (error: unknown) =>
  error instanceof ApiError && error.status === 401;

export const toastError = (error: unknown, fallback: string) => {
  console.error(fallback, error);
  if (isUnauthorized(error)) return;
  toast.error(error instanceof Error ? error.message : fallback);
};
