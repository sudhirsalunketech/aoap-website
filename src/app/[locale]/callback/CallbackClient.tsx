// src/app/[locale]/callback/CallbackClient.tsx
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/store/hooks";
import {
  setTokenFromCallback,
  fetchProfileThunk,
} from "@/store/features/authSlice";
import { refreshAccessToken } from "@/lib/api/auth";
import { AUTH_TOKEN_KEY, AUTH_RETURN_TO_KEY } from "@/lib/constants";

export default function CallbackClient({
  token,
  locale,
}: {
  token: string;
  locale: string;
}) {
  const router = useRouter();
  const dispatch = useAppDispatch();

  useEffect(() => {
    const handleCallback = async () => {
      // Store token in localStorage
      localStorage.setItem(AUTH_TOKEN_KEY, token);

      // Dispatch to Redux so auth state updates across the app
      dispatch(setTokenFromCallback(token));

      // Fetch and store normalized profile in Redux (also stores guestId in localStorage)
      try {
        const result = await dispatch(fetchProfileThunk()).unwrap();

        // Call refresh-token to establish the httpOnly refreshToken cookie
        // (manual login gets this via the signInGuest API response,
        // but Google OAuth redirect doesn't set it)
        if (result.guestId) {
          try {
            const refreshRes = await refreshAccessToken(result.guestId);
            const newToken = (refreshRes as unknown as { accessToken?: string })
              ?.accessToken;
            if (newToken) {
              localStorage.setItem(AUTH_TOKEN_KEY, newToken);
              dispatch(setTokenFromCallback(newToken));
            }
          } catch {
            // Non-blocking: refresh cookie may already be set by backend redirect
          }
        }
      } catch {
        // Non-blocking: profile will be fetched later via AuthBootstrap
      }

      const returnTo = localStorage.getItem(AUTH_RETURN_TO_KEY);
      localStorage.removeItem(AUTH_RETURN_TO_KEY);
      router.replace(returnTo || "/");
    };

    handleCallback();
  }, [token, router, dispatch]);

  return <p className="p-6">Signing you in…</p>;
}
