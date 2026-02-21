"use client";

import { useCallback, useRef, useState } from "react";

type AnimationData = Record<string, unknown>;

let cachedAnimation: AnimationData | null = null;
let loadingPromise: Promise<AnimationData> | null = null;

/**
 * Lazily loads smoke.json on first hover and caches it in memory
 * for all subsequent uses across the app.
 */
export function useSmokeAnimation() {
  const [animationData, setAnimationData] = useState<AnimationData | null>(
    cachedAnimation
  );
  const loadAttempted = useRef(false);

  const preload = useCallback(() => {
    if (cachedAnimation) {
      setAnimationData(cachedAnimation);
      return;
    }
    if (loadAttempted.current) return;
    loadAttempted.current = true;

    if (!loadingPromise) {
      loadingPromise = import("../../public/icons/smoke.json").then(
        (mod) => mod.default as unknown as AnimationData
      );
    }

    loadingPromise.then((data) => {
      cachedAnimation = data;
      setAnimationData(data);
    });
  }, []);

  return { animationData, preload };
}
