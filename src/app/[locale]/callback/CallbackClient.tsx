// src/app/[locale]/callback/CallbackClient.tsx
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/store/hooks";
import { setTokenFromCallback } from "@/store/features/authSlice";
import { fetchUserProfile } from "@/lib/api/auth";
import { AUTH_TOKEN_KEY, GUEST_ID_KEY } from "@/lib/constants";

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

      // Fetch profile to get guestId for refresh-token flow
      try {
        const profileRes = await fetchUserProfile();
        const profile = profileRes as unknown as {
          data?: { guestId?: string };
          guestId?: string;
        };
        const guestId = profile?.data?.guestId || profile?.guestId;
        if (guestId) {
          localStorage.setItem(GUEST_ID_KEY, String(guestId));
        }
      } catch {
        // Non-blocking: guestId will be fetched later if needed
      }

      // Redirect to home page
      router.replace(`/${locale}`);
    };

    handleCallback();
  }, [token, locale, router, dispatch]);

  return <p className="p-6">Signing you in…</p>;
}
