"use client";

import { useEffect } from "react";
import { Provider } from "react-redux";
import { store } from "@/store";
import { useAppDispatch } from "@/store/hooks";
import { hydrateTokenFromStorage } from "@/store/features/authSlice";
import { Toaster } from "sonner";

/** Runs once on mount to rehydrate auth state from localStorage */
function AuthBootstrap({ children }: { children: React.ReactNode }) {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(hydrateTokenFromStorage());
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
