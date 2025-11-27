import { apiClient } from "./client";
import { ApiError } from "./errors";

export async function fetchJson<T>(
  url: string,
  options?: RequestInit
): Promise<T> {
  const res = await apiClient.fetch(url, options);

  let data: any;
  try {
    data = await res.json();
  } catch {
    data = { error: `Request failed with status ${res.status}` };
  }

  if (!res.ok) {
    const errorMessage =
      data?.error ||
      data?.message ||
      data?.error?.message ||
      `Request failed with status ${res.status}`;
    throw new ApiError(errorMessage, res.status, data);
  }

  if (data?.error) {
    throw new ApiError(data.error, res.status, data);
  }

  return data as T;
}
