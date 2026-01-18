import axiosAPI from "./axios";

// Payload type
export type NewsletterSubscribePayload = {
  name: string;
  email: string;
  smsConsent: boolean;
  privacyConsent: boolean;
};

// API response type (adjust if backend differs)
export type NewsletterSubscribeResponse = {
  message: string;
};

// Subscribe API
export const subscribeToNewsletter = async (
  payload: NewsletterSubscribePayload
): Promise<NewsletterSubscribeResponse> => {
  const { data } = await axiosAPI.post(
    "/website/newsletter/subscribe",
    payload
  );
  return data;
};
