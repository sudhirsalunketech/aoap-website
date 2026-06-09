"use client";

// Built-in / External / Framework
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

// Components
import LoadingSpinner from "@/components/common/LoadingSpinner";
import { MainNavbarV2 } from "@/components/common/MainNavbarV2";
import MobileSidebar from "@/components/MobileSidebar";

// Hooks
import { useMobile } from "@/hooks/useMobile";
import { useAppDispatch } from "@/store/hooks";

// Store / State Actions
import {
  fetchProfileThunk,
  setTokenFromCallback,
} from "@/store/features/authSlice";

// Utils / Constants / API
import { refreshAccessToken } from "@/lib/api/auth";
import { AUTH_RETURN_TO_KEY, AUTH_TOKEN_KEY } from "@/lib/constants";

export default function CallbackClient({
  token,
  locale,
}: {
  token: string;
  locale: string;
}) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  const isMobile = useMobile();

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

  return (
    <div className="h-screen overflow-hidden">
      <div>
        <MobileSidebar
          isOpen={isMobile && isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
        />
        <MainNavbarV2
          stickyShowsNavLinks={false}
          stickyByDefault={true}
          showFiltersButton={false}
          hideCta
          hideAuth={false}
          hideBookingWidget={true}
          hideDesktopBookingWidget={true}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        />
      </div>
      <div className="flex justify-center items-center h-full">
        <LoadingSpinner message="Signing you in…" />
      </div>
    </div>
  );
}
