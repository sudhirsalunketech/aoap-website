"use client";

import { useEffect } from "react";
import { Provider } from "react-redux";
import { store } from "@/store";
import { useAppDispatch } from "@/store/hooks";
import {
  hydrateTokenFromStorage,
  fetchProfileThunk,
} from "@/store/features/authSlice";
import { AUTH_TOKEN_KEY } from "@/lib/constants";
import { Toaster } from "sonner";

/** Runs once on mount to rehydrate auth state from localStorage
 *  and fetch profile if token exists */
function AuthBootstrap({ children }: { children: React.ReactNode }) {
  const dispatch = useAppDispatch();

  useEffect(() => {
    // Hydrate auth state from localStorage on app start
    dispatch(hydrateTokenFromStorage());

    // If a token exists, fetch the guest profile into Redux
    const token = localStorage.getItem(AUTH_TOKEN_KEY);
    if (token) {
      dispatch(fetchProfileThunk());
    }
  }, [dispatch]);

  return <>{children}</>;
}

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <AuthBootstrap>{children}</AuthBootstrap>
      <Toaster
        position="top-right"
        toastOptions={{
          unstyled: true,
        }}
      />
    </Provider>
  );
}
