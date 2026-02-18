import axiosAPI from "./axios";

/*** Request Payload ***/
export type CareerApplicationPayload = {
  firstName: string;
  lastName: string;
  phoneCountryCode: string;
  phoneNumber: string;
  email: string;
  currentLocation: string;
  areaOfExpertise: string;
  totalExperienceYears: number;
  skillsDescription: string;
  resumeUrl: string;
  privacyConsent: boolean;
};

/*** API Call – Career Application (multipart/form-data for resume upload) ***/
export const submitCareerApplication = async (
  payload: Omit<CareerApplicationPayload, "resumeUrl">,
  resumeFile: File
) => {
  const formData = new FormData();

  formData.append("firstName", payload.firstName);
  formData.append("lastName", payload.lastName);
  formData.append("phoneCountryCode", payload.phoneCountryCode);
  formData.append("phoneNumber", payload.phoneNumber);
  formData.append("email", payload.email);
  formData.append("currentLocation", payload.currentLocation);
  formData.append("areaOfExpertise", payload.areaOfExpertise);
  formData.append("totalExperienceYears", String(payload.totalExperienceYears));
  formData.append("skillsDescription", payload.skillsDescription);
  formData.append("privacyConsent", String(payload.privacyConsent));
  formData.append("resume", resumeFile);

  const response = await axiosAPI.post(
    "/website/career-applications",
    formData
  );

  return response.data;
};
