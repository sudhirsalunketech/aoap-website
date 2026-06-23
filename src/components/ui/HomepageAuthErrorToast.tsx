"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef } from "react";

import { usePathname, useRouter } from "@/i18n/navigation";
import showToast from "@/lib/toast";

function HomepageAuthErrorToastContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const hasShownRef = useRef(false);

  useEffect(() => {
    if (hasShownRef.current) return;

    const hasError = searchParams.has("authError");
    if (!hasError) return;
    const errorParam = searchParams.get("authError");

    hasShownRef.current = true;
    const finalMessage = errorParam
      ? decodeURIComponent(errorParam)
      : "Something went wrong";

    showToast.error("Error", finalMessage);

    router.replace(pathname);
  }, [searchParams, pathname, router]);

  return null;
}

export default function HomepageAuthErrorToast() {
  return (
    <Suspense fallback={null}>
      <HomepageAuthErrorToastContent />
    </Suspense>
  );
}
