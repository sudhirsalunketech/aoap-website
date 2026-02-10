import axiosAPI from "./axios";

export const registerNewUser = (payload: object) => {
  return axiosAPI.post("/guest/signup", payload);
};

export const loginUser = (payload: object) => {
  return axiosAPI.post(
    `/guest/signin?redirect=${encodeURIComponent("http://localhost:3000/en/callback")}`,
    payload
  );
};

export const fetchUserProfile = () => {
  return axiosAPI.get("/guest/profile");
};

export const refreshAccessToken = (guestId: string) => {
  return axiosAPI.post("/guest/refresh-token", { guestId });
};

export const logoutUser = (refreshToken?: string) => {
  return axiosAPI.post("/guest/logout", {
    ...(refreshToken ? { refreshToken } : {}),
  });
};
