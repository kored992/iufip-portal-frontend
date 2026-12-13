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

export async function apiClient<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    credentials: "include",
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });

  if (res.status === 204) return undefined as T;

  const body: unknown = await res.json().catch(() => null);

  if (!res.ok) {
    const detail =
      (body as { error?: { detail?: string } })?.error?.detail ??
      (body as { detail?: string })?.detail ??
      `Request failed (${res.status})`;
    const fieldErrors = (
      body as { error?: { errors?: Record<string, string[]> } }
    )?.error?.errors;
    throw new ApiError(res.status, detail, fieldErrors);
  }

  return body as T;
}
