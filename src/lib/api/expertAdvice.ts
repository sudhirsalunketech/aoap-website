import axiosAPI from "./axios";

/* =========================
   REQUEST TYPES
========================= */

export type CreateExpertAdviceRequestPayload = {
  groupSize: string; // backend accepts string
  tripType: string;
  sxsExperience: string; // ✅ FIXED
  priority: string;
  name: string;
  email?: string; // ✅ ADD
  phone?: string; // ✅ ADD
  smsConsent: boolean;
  privacyConsent: boolean;
};

/* =========================
   RESPONSE TYPES
========================= */

export type ExpertAdviceResponse = {
  statusCode: number;
  message: string;
};

/* =========================
   API FUNCTION (POST ONLY)
========================= */

/**
 * Submit Expert Advice form
 * POST /api/website/expert-advice
 */
export const createExpertAdviceRequest = async (
  payload: CreateExpertAdviceRequestPayload
): Promise<ExpertAdviceResponse> => {
  const response = await axiosAPI.post<ExpertAdviceResponse>(
    "/website/expert-advice",
    payload
  );

  // Axios interceptor unwraps response.data
  return response as unknown as ExpertAdviceResponse;
};
