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
  referralSource: string;
  visitReason: string;
};

/*** API Call – Contact Us ***/
type ContactUsResponse = {
  success: boolean;
  message: string;
  submittedAt: string;
};

export const submitContactForm = async (
  payload: ContactUsPayload
): Promise<ContactUsResponse> => {
  // Axios automatically typings response.data as ContactUsResponse when provided as a generic
  const response = await axiosAPI.post<ContactUsResponse>(
    "/website/contact-us",
    payload
  );
  const data = response.data || response;

  return data || { success: false, message: "", submittedAt: "" };
};
