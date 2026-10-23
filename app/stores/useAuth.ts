import { create } from "zustand";
import type User from "~/types/user";
import { toast } from "sonner";
import { devtools } from "zustand/middleware";
import { apiRequest, isUnauthorized, type ApiOptions } from "~/lib/api";

interface RawUser {
  _id: string;
  email: string;
  name: string;
  avatar?: string;
  createdAt?: string;
  updatedAt?: string;
}

interface AuthResponse {
  token: string;
  user: RawUser;
}

interface AuthState {
  user: User | null;
  token: string | null;
  signIn: (email: string, password: string) => Promise<boolean>;
  signUp: (name: string, email: string, password: string) => Promise<boolean>;
  verifyToken: (token: string) => Promise<boolean>;
  updateUser: (updates: Partial<User>) => void;
  expireSession: (token: string) => void;
  logOut: () => void;
  isLoading: boolean;
  isVerifying: boolean;
  verifyFailed: boolean;
  error: string | null;
}

const toUser = (rawUser: RawUser): User => ({
  id: rawUser._id,
  email: rawUser.email,
  name: rawUser.name,
  avatar: rawUser.avatar || "",
  createdAt: rawUser.createdAt,
  updatedAt: rawUser.updatedAt,
});

export const useAuth = create<AuthState>()(
  devtools((set, get) => {
    const authenticate = async (
      path: string,
      body: Record<string, string>,
      successMessage: string
    ): Promise<boolean> => {
      set({ isLoading: true, error: null });
      try {
        const { token, user } = await apiRequest<AuthResponse>(path, {
          method: "POST",
          body,
        });
        localStorage.setItem("authToken", token);
        set({ user: toUser(user), token, verifyFailed: false });
        toast.success(successMessage);
        return true;
      } catch (err: Error | any) {
        console.error(err);
        toast.error(err.message);
        set({ error: err.message });
        return false;
      } finally {
        set({ isLoading: false });
      }
    };

    return {
      user: null,
      token:
        typeof window !== "undefined"
          ? localStorage.getItem("authToken")
          : null,
      isLoading: false,
      isVerifying: false,
      verifyFailed: false,
      error: null,

      signIn: (email, password) =>
        authenticate(
          "/api/auth/sign-in",
          { email, password },
          "Logged In successfully!"
        ),

      signUp: (name, email, password) =>
        authenticate(
          "/api/auth/sign-up",
          { name, email, password },
          "Account created successfully!"
        ),

      verifyToken: async (token) => {
        set({ isVerifying: true, verifyFailed: false, error: null });
        try {
          const rawUser = await apiRequest<RawUser>("/api/user/verify-token", {
            token,
          });
          if (get().token !== token) return false;
          set({ user: toUser(rawUser) });
          return true;
        } catch (err: Error | any) {
          console.error("Token verification error:", err);
          if (isUnauthorized(err)) {
            get().expireSession(token);
          } else if (get().token === token) {
            set({ verifyFailed: true, error: err.message });
          }
          return false;
        } finally {
          set({ isVerifying: false });
        }
      },

      updateUser: (updates) => {
        set((state) => ({
          user: state.user ? { ...state.user, ...updates } : null,
        }));
      },

      expireSession: (token) => {
        if (get().token !== token) return;
        localStorage.removeItem("authToken");
        set({
          user: null,
          token: null,
          verifyFailed: false,
          error: "Session expired. Please sign in again.",
        });
        toast.error("Session expired. Please sign in again.");
      },

      logOut: () => {
        localStorage.removeItem("authToken");
        set({
          user: null,
          token: null,
          isLoading: false,
          verifyFailed: false,
          error: null,
        });
        toast.success("Logged out successfully");
      },
    };
  })
);

export const authRequest = async <T>(
  path: string,
  options: Omit<ApiOptions, "token"> = {}
): Promise<T> => {
  const { token, expireSession } = useAuth.getState();
  try {
    return await apiRequest<T>(path, { ...options, token });
  } catch (error) {
    if (token && isUnauthorized(error)) expireSession(token);
    throw error;
  }
};
