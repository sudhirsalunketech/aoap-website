import axiosAPI from "./axios";
import type { SystemConfigResponse } from "@/types/config";

/**
 * Fetch system configuration from the API
 *
 * @returns Promise<SystemConfigResponse> - The system config response
 */
export async function fetchSystemConfig(): Promise<SystemConfigResponse> {
  try {
    const response = await axiosAPI.get<SystemConfigResponse>(
      "/master/system-config?portalScope=web&page=1&limit=99999"
    );

    // Axios interceptor unwraps response.data, so response is already SystemConfigResponse
    return response as unknown as SystemConfigResponse;
  } catch (error) {
    // Return empty config when API is unavailable (e.g., during static UI development)
    console.warn("Failed to fetch system config:", error);
    return { data: [], total: 0 };
  }
}
