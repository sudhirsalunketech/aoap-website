"use client";

import { GoogleTagManager } from "@next/third-parties/google";
import { useEffect, useState } from "react";

type DeferredGoogleTagManagerProps = {
  gtmId: string;
  delayMs?: number;
};

export default function DeferredGoogleTagManager({
  gtmId,
  delayMs = 12000,
}: DeferredGoogleTagManagerProps) {
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout> | null = null;
    const load = () => setShouldLoad(true);

    const onFirstInteraction = () => {
      if (timeoutId !== null) {
        globalThis.clearTimeout(timeoutId);
      }
      load();
    };

    timeoutId = globalThis.setTimeout(load, delayMs);
    globalThis.addEventListener("pointerdown", onFirstInteraction, {
      once: true,
      passive: true,
    });
    globalThis.addEventListener("keydown", onFirstInteraction, { once: true });
    globalThis.addEventListener("scroll", onFirstInteraction, {
      once: true,
      passive: true,
    });

    return () => {
      if (timeoutId !== null) globalThis.clearTimeout(timeoutId);
      globalThis.removeEventListener("pointerdown", onFirstInteraction);
      globalThis.removeEventListener("keydown", onFirstInteraction);
      globalThis.removeEventListener("scroll", onFirstInteraction);
    };
  }, [delayMs]);

  if (!shouldLoad) return null;

  return <GoogleTagManager gtmId={gtmId} />;
}
