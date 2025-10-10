import axiosAPI from "./axios";

export const registerNewUser = (payload: object) => {
  return axiosAPI.post("/guest/signup", payload);
};

export const loginUser = (payload: object) => {
  console.log("🚀 ~ payload:", payload);
  return axiosAPI.post("/guest/signin", payload);
};

export const fetchUserProfile = () => {
  return axiosAPI.get("/guest/getProfile");
};
