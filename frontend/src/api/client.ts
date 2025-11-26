import { useAuthStore } from "@/store/auth";

class ApiClient {
  private isRefreshing = false;
  private refreshWaiters: ((token: string | null) => void)[] = [];

  private getToken(): string | null {
    return useAuthStore.getState().accessToken;
  }

  private setToken(token: string | null): void {
    useAuthStore.getState().setAccessToken(token);
  }

  private logout(): void {
    useAuthStore.getState().logoutClient();
  }

  private waitForToken(): Promise<string | null> {
    return new Promise<string | null>((resolve) => {
      this.refreshWaiters.push(resolve);
    });
  }

  private async performTokenRefresh(): Promise<string | null> {
    const res = await fetch("/api/auth/refresh", {
      method: "POST",
      credentials: "include",
    });

    if (!res.ok) {
      return null;
    }

    const data = await res.json();
    return data.accessToken;
  }

  async refreshToken(): Promise<string | null> {
    if (this.isRefreshing) {
      return this.waitForToken();
    }

    this.isRefreshing = true;

    try {
      const newToken = await this.performTokenRefresh();

      this.refreshWaiters.forEach((cb) => cb(newToken));
      this.refreshWaiters = [];

      return newToken;
    } finally {
      this.isRefreshing = false;
    }
  }

  private createAuthHeaders(
    options: RequestInit,
    token: string | null
  ): Headers {
    const headers = new Headers(options.headers || {});
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    return headers;
  }

  private async handleUnauthorized(
    url: string,
    options: RequestInit
  ): Promise<Response | null> {
    const isAuthRoute = url.includes("/auth");
    if (isAuthRoute) {
      return null;
    }

    const newToken = await this.refreshToken();
    if (!newToken) {
      this.logout();
      return null;
    }

    this.setToken(newToken);

    const retryHeaders = this.createAuthHeaders(options, newToken);
    return fetch(url, {
      ...options,
      headers: retryHeaders,
      credentials: "include",
    });
  }

  async fetch(url: string, options: RequestInit = {}): Promise<Response> {
    const accessToken = this.getToken();
    const headers = this.createAuthHeaders(options, accessToken);

    let response = await fetch(url, {
      ...options,
      headers,
      credentials: "include",
    });

    if (response.status === 401) {
      const retryResponse = await this.handleUnauthorized(url, options);
      if (retryResponse) {
        return retryResponse;
      }
    }

    return response;
  }
}

export const apiClient = new ApiClient();
