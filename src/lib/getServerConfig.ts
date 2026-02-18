import { connection } from "next/server";
import { fetchSystemConfig } from "@/lib/api/config";
import { transformConfig, getDefaultConfig } from "@/lib/transformConfig";
import type { NormalizedConfig } from "@/types/config";

export interface ServerConfigResult {
  config: NormalizedConfig;
  error: string | null;
}

/**
 * Fetch and transform config on the server
 *
 * This function is meant to be called from server components (layouts, pages)
 * to pre-fetch the config before hydrating the client.
 *
 * If the fetch fails, returns default config with "fail open" strategy.
 */
export async function getServerConfig(): Promise<ServerConfigResult> {
  // Opt out of static generation — ensures config is fetched fresh on every request
  // Without this, Next.js caches the config at build time and never re-fetches
  // await connection();

  try {
    const response = await fetchSystemConfig();
    console.log("Response from api: ------>", JSON.stringify(response));
    const config = transformConfig(response);
    return {
      config,
      error: null,
    };
  } catch (err) {
    console.error("[Config] Failed to fetch system config:", err);

    // Return default config on error (fail open)
    return {
      config: getDefaultConfig(),
      error: err instanceof Error ? err.message : "Failed to fetch config",
    };
  }
}
