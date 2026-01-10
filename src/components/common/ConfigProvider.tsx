"use client";

import { useEffect, useRef } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  hydrateConfig,
  setConfigError,
  selectConfigLoaded,
} from "@/store/features/configSlice";
import type { NormalizedConfig } from "@/types/config";

interface ConfigProviderProps {
  /** Pre-fetched and transformed config from server */
  initialConfig: NormalizedConfig | null;
  /** Error message if config fetch failed on server */
  error?: string | null;
  /** Children to render */
  children: React.ReactNode;
}

/**
 * ConfigProvider - Hydrates Redux store with server-fetched config
 *
 * This component receives pre-fetched config from a server component
 * and dispatches it to Redux store on initial mount.
 *
 * Usage in layout:
 * ```tsx
 * // In a server component (layout.tsx)
 * const config = await fetchAndTransformConfig();
 *
 * // Pass to ConfigProvider
 * <ConfigProvider initialConfig={config}>
 *   {children}
 * </ConfigProvider>
 * ```
 */
export function ConfigProvider({
  initialConfig,
  error,
  children,
}: ConfigProviderProps) {
  const dispatch = useAppDispatch();
  const isLoaded = useAppSelector(selectConfigLoaded);
  const hasHydrated = useRef(false);

  useEffect(() => {
    // Only hydrate once
    if (hasHydrated.current || isLoaded) {
      return;
    }

    hasHydrated.current = true;

    if (error || !initialConfig) {
      // If there was an error, dispatch error action (will use defaults)
      dispatch(setConfigError(error || "Failed to load configuration"));
    } else {
      // Hydrate with the fetched config
      dispatch(hydrateConfig(initialConfig));
    }
  }, [dispatch, initialConfig, error, isLoaded]);

  return <>{children}</>;
}

export default ConfigProvider;
