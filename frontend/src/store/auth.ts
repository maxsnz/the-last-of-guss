import { create } from "zustand";

interface User {
  username: string;
  role: "admin" | "nikita" | "survivor";
}

interface AuthState {
  user: User | null;
  accessToken: string | null;

  setUser: (user: User | null) => void;
  setAccessToken: (token: string | null) => void;

  logoutClient: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  accessToken: null,

  setUser: (user) => set({ user }),
  setAccessToken: (token) => set({ accessToken: token }),

  logoutClient: () => set({ user: null, accessToken: null }),
}));
