import { create } from "zustand";
import Cookies from "js-cookie";

export type UserRole = "admin" | "superadmin" | "supervisor";

export interface User {
  _id?: string;
  id?: string;
  email: string;
  name: string;
  role: UserRole;
  status?: string | null;
  };


interface AuthState {
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
  initialize: () => void;
}

const COOKIE_OPTIONS: Cookies.CookieAttributes = {
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  expires: 7,
};

function base64UrlDecode(value: string): string | null {
  try {
    const base64 = value.replace(/-/g, "+").replace(/_/g, "/");
    const padding = "=".repeat((4 - (base64.length % 4)) % 4);
    const decoded = atob(base64 + padding);

    return decodeURIComponent(
      decoded
        .split("")
        .map((char) => `%${char.charCodeAt(0).toString(16).padStart(2, "0")}`)
        .join(""),
    );
  } catch {
    return null;
  }
}

function decodeJwtPayload<T>(token: string): T | null {
  const parts = token.split(".");
  if (parts.length !== 3) return null;

  const payload = base64UrlDecode(parts[1]);
  if (!payload) return null;

  try {
    return JSON.parse(payload) as T;
  } catch {
    return null;
  }
}

function getUserFromToken(token: string): User | null {
  const payload = decodeJwtPayload<{
    sub?: string;
    email?: string;
    username?: string;
    role?: UserRole;
  }>(token);

  if (!payload?.sub || !payload?.email || !payload?.role) {
    return null;
  }

  return {
    id: payload.sub,
    email: payload.email,
    name: payload.username || "",
    role: payload.role,
  };
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  user: null,
  isAuthenticated: false,
  isLoading: true,

  login: (token: string, user: User) => {
    Cookies.set("token", token, COOKIE_OPTIONS);
    Cookies.set("user", JSON.stringify(user), COOKIE_OPTIONS);

    set({
      token,
      user,
      isAuthenticated: true,
      isLoading: false,
    });
  },

  logout: () => {
    Cookies.remove("token");
    Cookies.remove("user");

    set({
      token: null,
      user: null,
      isAuthenticated: false,
      isLoading: false,
    });
  },

  initialize: () => {
    const token = Cookies.get("token");
    const userRaw = Cookies.get("user");

    if (token) {
      let user: User | null = null;

      if (userRaw) {
        try {
          user = JSON.parse(userRaw) as User;
        } catch {
          user = null;
        }
      }

      if (!user) {
        user = getUserFromToken(token);
        if (user) {
          Cookies.set("user", JSON.stringify(user), COOKIE_OPTIONS);
        }
      }

      set({
        token,
        user,
        isAuthenticated: Boolean(user),
        isLoading: false,
      });
      return;
    }

    set({
      token: null,
      user: null,
      isAuthenticated: false,
      isLoading: false,
    });
  },
}));
