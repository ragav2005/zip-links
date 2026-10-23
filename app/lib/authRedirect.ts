import type { NavigateFunction } from "react-router";

export interface AuthState {
  url?: string;
  from?: string;
}

export const goToApp = (navigate: NavigateFunction, state: AuthState | null) =>
  state?.url
    ? navigate("/shorten", { replace: true, state: { url: state.url } })
    : navigate(state?.from ?? "/shorten", { replace: true });
