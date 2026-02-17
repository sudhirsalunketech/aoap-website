import axiosAPI from "./axios";
import type {
  SystemConfigResponse,
  SimplifiedConfigResponse,
} from "@/types/config";

/**
 * Fetch system configuration from the API
 *
 * API returns flat key-value format:
 * { "UI.FEATURE.AUTH.SHOW_LOGIN_BUTTON": "false", ... }
 *
 * @returns Promise with either flat format or legacy { data: [] } format
 */
export async function fetchSystemConfig(): Promise<
  SystemConfigResponse | SimplifiedConfigResponse
> {
  try {
    const response = await axiosAPI.get<
      SystemConfigResponse | SimplifiedConfigResponse
    >("/master/system-config", {
      params: {
        portalScope: "web",
        page: 1,
        limit: 99999,
      },
    });
    console.log("Config values from api: ------++++->", response);
    return {
      "UI.FEATURE.AUTH.SHOW_LOGIN_BUTTON": "false",
      "UI.FEATURE.BOOKING.ENABLE_BOOKING_ENGINE": "false",
    };
    // @ts-expect-error response type mismatch
    return response;
    // return response as unknown as
    //   | SystemConfigResponse
    //   | SimplifiedConfigResponse;
  } catch (error) {
    // Return empty config when API is unavailable (e.g., during static UI development)
    console.warn("Failed to fetch system config:", error);
    return { data: [], total: 0 };
  }
}
