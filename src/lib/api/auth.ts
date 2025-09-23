import axiosAPI from "./axios";

import { RegisterFormValues } from "@/types";
export const registerNewUser = (
  payload: Omit<RegisterFormValues, "confirmPassword">
) => {
  return axiosAPI.post("/auth/signup", payload);
};
