import axiosAPI from "./axios";

export const registerNewUser = (payload: object) => {
  return axiosAPI.post("/guest/signup", payload);
};

export const loginUser = (payload: object) => {
  return axiosAPI.post(
    `/guest/signin?redirect=${encodeURIComponent("http://localhost:3000/en/callback")}`,
    payload,
  );
};

export const fetchUserProfile = () => {
  return axiosAPI.get("/guest/getProfile");
};
