import axiosAPI from "./axios";

// API Response Types
export type GuestProfile = {
  profileId: string;
  firstName: string;
  lastName: string;
  gender: "MALE" | "FEMALE" | "OTHER";
  dob: string; // ISO date
  profilePicUrl: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  preferences: Record<string, unknown>; // arbitrary JSON
  isActive: boolean;
  createdAt: string; // ISO date
  updatedAt: string; // ISO date
};

export type GuestData = {
  guestId: string;
  email: string;
  mobile: string;
  isRegistered: boolean;
  isEmailVerified: boolean;
  isMobileVerified: boolean;
  isActive: boolean;
  isPromotionsOptIn: boolean;
  isWhatsappOptIn: boolean;
  createdAt: string; // ISO date
  updatedAt: string; // ISO date
  profile: GuestProfile | null; // nullable if no profile
};

export type GetGuestByIdResponse = {
  success: boolean;
  message: string;
  data: GuestData;
};

export type UpdateGuestProfilePayload = {
  firstName: string;
  lastName: string;
  gender: "MALE" | "FEMALE" | "OTHER";
  dob: string; // ISO date format YYYY-MM-DD
  profilePicUrl: string; // Consistent with GuestProfile
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  preferences?: Record<string, unknown>;
};

export type UpdateGuestProfileResponse = {
  success: boolean;
  message: string;
  data?: GuestData;
};

/**
 * Fetch guest by ID from the API
 * @param id - The guest ID
 * @param signal - Optional AbortSignal for request cancellation
 * @returns Promise resolving to the guest data
 * @throws Error with 404 status if guest not found
 */
export const getGuestById = async (
  id: string,
  signal?: AbortSignal
): Promise<GetGuestByIdResponse> => {
  const response = await axiosAPI.get<GetGuestByIdResponse>(
    `/master/guests/${id}`,
    { signal }
  );

  // Axios interceptor unwraps response.data, so response is already GetGuestByIdResponse
  return response as unknown as GetGuestByIdResponse;
};

/**
 * Update guest profile (authenticated user's profile)
 * Uses JWT token from localStorage (handled by axios interceptor)
 * @param payload - The profile data to update
 * @param signal - Optional AbortSignal for request cancellation
 * @returns Promise resolving to the updated guest data
 */
export const updateGuestProfile = async (
  payload: UpdateGuestProfilePayload,
  signal?: AbortSignal
): Promise<UpdateGuestProfileResponse> => {
  const response = await axiosAPI.put<UpdateGuestProfileResponse>(
    `/guest/profile`,
    payload,
    { signal }
  );

  // Axios interceptor unwraps response.data, so response is already UpdateGuestProfileResponse
  return response as unknown as UpdateGuestProfileResponse;
};
