import { API_BASE_URL } from "@/config/api";

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public fieldErrors?: Record<string, string[]>
  ) {
    super(message);
    this.name = "ApiError";
  }
}

const GENERIC_SERVER_ERROR = "Something went wrong. Please try again.";

export async function apiClient<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${API_BASE_URL}${path}`, {
      credentials: "include",
      headers: { "Content-Type": "application/json", ...options.headers },
      ...options,
    });
  } catch {
    // Do not surface raw network exceptions to UI callers.
    throw new ApiError(0, "Unable to reach the server. Check your connection and try again.");
  }

  if (res.status === 204) return undefined as T;

  const body: unknown = await res.json().catch(() => null);

  if (!res.ok) {
    // Never forward internal server error details to the browser; only client-facing
    // detail from 4xx responses is surfaced.
    const detail =
      res.status < 500
        ? (body as { error?: { detail?: string } })?.error?.detail ??
          (body as { detail?: string })?.detail
        : undefined;
    const message =
      typeof detail === "string" && detail.trim()
        ? detail
        : res.status >= 500
          ? GENERIC_SERVER_ERROR
          : `Request failed (${res.status})`;
    const fieldErrors = (
      body as { error?: { errors?: Record<string, string[]> } }
    )?.error?.errors;
    throw new ApiError(res.status, message, fieldErrors);
  }

  return body as T;
}
