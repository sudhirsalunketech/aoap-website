import { AUTH_TOKEN_KEY, GUEST_ID_KEY } from "@/lib/constants";
import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";

const axiosAPI = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:9090/api",
  timeout: 10000, // 10s timeout
  withCredentials: true, // send httpOnly refreshToken cookie with requests
});

// Request interceptor â†’ attach token if exists
axiosAPI.interceptors.request.use(
  (config) => {
    const token =
      typeof window !== "undefined"
        ? localStorage.getItem(AUTH_TOKEN_KEY)
        : null;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ---------- 401 Refresh Token Logic ----------

let isRefreshing = false;
let pendingRequests: Array<{
  resolve: (token: string) => void;
  reject: (error: unknown) => void;
}> = [];

const processQueue = (error: unknown, token: string | null = null) => {
  pendingRequests.forEach(({ resolve, reject }) => {
    if (error) {
      reject(error);
    } else if (token) {
      resolve(token);
    }
  });
  pendingRequests = [];
};

/** URLs that should NOT trigger the refresh flow (to avoid infinite loops) */
const SKIP_REFRESH_URLS = ["/guest/refresh-token", "/guest/logout"];

const shouldSkipRefresh = (url?: string): boolean => {
  if (!url) return false;
  return SKIP_REFRESH_URLS.some((skip) => url.includes(skip));
};

/**
 * OTP / resend calls may legitimately return 401 (wrong OTP, expired session).
 * Do not run refresh-token + redirect — let callers show inline/toast errors.
 */
const REJECT_401_WITHOUT_REFRESH_URLS = [
  "/guest/verify/otp",
  "/guest/login-mobile/verify",
  "/guest/resend/otp",
];

const shouldReject401WithoutRefresh = (url?: string): boolean => {
  if (!url) return false;
  return REJECT_401_WITHOUT_REFRESH_URLS.some((u) => url.includes(u));
};

const clearSessionAndRedirect = () => {
  if (typeof window === "undefined") return;
  localStorage.removeItem(AUTH_TOKEN_KEY);
  localStorage.removeItem(GUEST_ID_KEY);
  window.location.href = "/";
};

// Response interceptor â†’ unwrap data or handle 401 with refresh
axiosAPI.interceptors.response.use(
  (response) => response.data,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };

    if (
      error.response?.status === 401 &&
      shouldReject401WithoutRefresh(originalRequest.url)
    ) {
      return Promise.reject(error);
    }

    // Only attempt refresh on 401, and not for auth endpoints themselves
    if (
      error.response?.status !== 401 ||
      originalRequest._retry ||
      shouldSkipRefresh(originalRequest.url)
    ) {
      return Promise.reject(error);
    }

    // If already refreshing, queue this request
    if (isRefreshing) {
      return new Promise<string>((resolve, reject) => {
        pendingRequests.push({ resolve, reject });
      }).then((newToken) => {
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return axiosAPI(originalRequest);
      });
    }

    originalRequest._retry = true;
    isRefreshing = true;

    try {
      const guestId =
        typeof window !== "undefined"
          ? localStorage.getItem(GUEST_ID_KEY)
          : null;

      if (!guestId) {
        throw new Error("No guestId available for token refresh");
      }

      // Call refresh-token endpoint (refreshToken cookie is sent automatically)
      const refreshResponse = await axiosAPI.post("/guest/refresh-token", {
        guestId,
      });

      const newToken =
        (refreshResponse as unknown as { accessToken?: string })?.accessToken ??
        null;

      if (!newToken) {
        throw new Error("No accessToken in refresh response");
      }

      // Update localStorage with new token
      localStorage.setItem(AUTH_TOKEN_KEY, newToken);

      // Resolve all queued requests with new token
      processQueue(null, newToken);

      // Retry the original request
      originalRequest.headers.Authorization = `Bearer ${newToken}`;
      return axiosAPI(originalRequest);
    } catch (refreshError) {
      // Refresh failed â†’ attempt logout and clear session
      processQueue(refreshError, null);

      try {
        const currentToken =
          typeof window !== "undefined"
            ? localStorage.getItem(AUTH_TOKEN_KEY)
            : null;
        if (currentToken) {
          await axiosAPI.post("/guest/logout", {
            refreshToken: currentToken,
          });
        }
      } catch {
        // Logout API failed â€” still proceed with local cleanup
      }

      clearSessionAndRedirect();
      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  }
);

export default axiosAPI;
