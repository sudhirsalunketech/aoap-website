"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function CallbackClient({ token }: { token: string }) {
  const router = useRouter();

  useEffect(() => {
    localStorage.setItem("token", token);
    router.replace("/");
  }, [token, router]);

  return <p className="p-6">Signing you in…</p>;
}




