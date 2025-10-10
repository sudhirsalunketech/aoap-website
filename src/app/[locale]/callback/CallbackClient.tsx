// src/app/[locale]/callback/CallbackClient.tsx
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
// import { useAppDispatch } from "@/store/hooks";
// import { meThunk } from "@/store/features/authSlice";

export default function CallbackClient({
  token,
  locale,
}: {
  token: string;
  locale: string;
}) {
  const router = useRouter();
  // const dispatch = useAppDispatch();

  useEffect(() => {
    // Persist token (quick win; switch to HttpOnly cookie later if desired)
    localStorage.setItem("token", token);

    // Optionally hydrate user before redirect:
    // dispatch(meThunk()).finally(() => router.replace(`/${locale}/dashboard`));

    router.replace(`/${locale}`);
  }, [token, locale, router]);

  return <p className="p-6">Signing you in…</p>;
}
