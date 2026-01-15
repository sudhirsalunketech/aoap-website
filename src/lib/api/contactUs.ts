import axiosAPI from "./axios";

/*** Request Payload ***/
export type ContactUsPayload = {
  firstName: string;
  lastName: string;
  phoneNo: string;
  email: string;
  message: string;
  smsConsent: boolean;
  privacyConsent: boolean;
};

/*** API Call – Contact Us ***/
export const submitContactForm = async (payload: ContactUsPayload) => {
  const response = await axiosAPI.post("/website/contact-us", payload);

  return response.data;
};
