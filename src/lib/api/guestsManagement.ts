import axiosAPI from "./axios";

// API Request Types
export type CreateGuestPayload = {
  email: string;
  mobile: string;
  isRegistered?: boolean;
};

export type UpdateGuestPayload = {
  email?: string;
  mobile?: string;
  isRegistered?: boolean;
  isActive?: boolean;
  isEmailVerified?: boolean;
  isMobileVerified?: boolean;
  isPromotionsOptIn?: boolean;
  isWhatsappOptIn?: boolean;
};

// API Response Types
export type GuestManagementResponse = {
  success: boolean;
  message: string;
  data?: unknown;
};

export type GetGuestsResponse = {
  success: boolean;
  message: string;
  data: Array<{
    guestId: string;
    email: string;
    mobile: string;
    isRegistered: boolean;
    isActive: boolean;
    profile?: {
      firstName: string;
      lastName: string;
      dob: string;
    } | null;
  }>;
};

export const getManagementGuests = async (): Promise<GetGuestsResponse> => {
  const response = await axiosAPI.get<GetGuestsResponse>(`/guests`);

  // Axios interceptor unwraps response.data, so response is already GetGuestsResponse
  return response as unknown as GetGuestsResponse;
};

export const getManagementGuestById = async (
  id: string
): Promise<GuestManagementResponse> => {
  const response = await axiosAPI.get<GuestManagementResponse>(`/guests/${id}`);

  // Axios interceptor unwraps response.data, so response is already GuestManagementResponse
  return response as unknown as GuestManagementResponse;
};

/**
 * Create a new guest
 * @param payload - The guest data to create
 * @returns Promise resolving to the response
 */
export const createGuest = async (
  payload: CreateGuestPayload
): Promise<GuestManagementResponse> => {
  const response = await axiosAPI.post<GuestManagementResponse>(
    `/guests`,
    payload
  );

  // Axios interceptor unwraps response.data, so response is already GuestManagementResponse
  return response as unknown as GuestManagementResponse;
};

/**
 * Update an existing guest by ID
 * @param id - The guest ID
 * @param payload - The guest data to update
 * @returns Promise resolving to the response
 */
export const updateManagementGuest = async (
  id: string,
  payload: UpdateGuestPayload
): Promise<GuestManagementResponse> => {
  const response = await axiosAPI.put<GuestManagementResponse>(
    `/guests/${id}`,
    payload
  );

  // Axios interceptor unwraps response.data, so response is already GuestManagementResponse
  return response as unknown as GuestManagementResponse;
};

/**
 * Soft delete a guest by ID
 * @param id - The guest ID
 * @returns Promise resolving to the response
 */
export const deleteManagementGuest = async (
  id: string
): Promise<GuestManagementResponse> => {
  const response = await axiosAPI.delete<GuestManagementResponse>(
    `/guests/${id}`
  );

  // Axios interceptor unwraps response.data, so response is already GuestManagementResponse
  return response as unknown as GuestManagementResponse;
};

/**
 * Hard delete a guest by ID
 * @param id - The guest ID
 * @returns Promise resolving to the response
 */
export const hardDeleteManagementGuest = async (
  id: string
): Promise<GuestManagementResponse> => {
  const response = await axiosAPI.delete<GuestManagementResponse>(
    `/guests/${id}/hard`
  );

  // Axios interceptor unwraps response.data, so response is already GuestManagementResponse
  return response as unknown as GuestManagementResponse;
};
