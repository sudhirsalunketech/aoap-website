import axiosAPI from "./axios";
import {
  GetGuestContactsResponse,
  GuestContactResponse,
  GuestType,
} from "@/types";

export type SavedGuestFormModalPayload = {
  id?: string;
  firstName: string;
  lastName: string;
  type: GuestType;
  phoneCode: string;
  phoneNumber: string;
  email: string;
};

// API Request Types
type CreateGuestContactPayload = {
  guestOwnerId: string;
  firstName: string;
  lastName: string;
  type: GuestType;
  email: string;
  mobile: string;
  dob?: string;
  displayName?: string;
  linkedGuestId?: number | null;
};

type UpdateGuestContactPayload = {
  firstName?: string;
  lastName?: string;
  email?: string;
  mobile?: string;
  dob?: string;
  displayName?: string;
  type: GuestType;
  isActive?: boolean;
  linkedGuestId?: number | null;
};

/**
 * Get all guest contacts for a specific owner
 * @param ownerId - The guest owner ID to fetch contacts for
 * @param page - Page number for pagination (optional)
 * @param limit - Number of items per page (optional)
 * @returns Promise resolving to the list of guest contacts
 */
export const getGuestContacts = async (
  ownerId?: string,
  page?: number,
  limit?: number
): Promise<GetGuestContactsResponse> => {
  const baseUrl = ownerId ? `/guest-contacts/${ownerId}` : "/guest-contacts";

  const response = await axiosAPI.get<GetGuestContactsResponse>(baseUrl, {
    params: {
      page,
      limit,
    },
  });

  // Axios interceptor unwraps response.data, so response is already GetGuestContactsResponse
  return response as unknown as GetGuestContactsResponse;
};

/**
 * Get a single guest contact by ID
 * @param id - The guest contact ID
 * @returns Promise resolving to the guest contact
 */
export const getGuestContactById = async (
  id: string
): Promise<GuestContactResponse> => {
  const response = await axiosAPI.get<GuestContactResponse>(
    `/guest-contacts/${id}`
  );

  // Axios interceptor unwraps response.data, so response is already GuestContactResponse
  return response as unknown as GuestContactResponse;
};

/**
 * Create a new guest contact
 * @param payload - The guest contact data to create
 * @returns Promise resolving to the response
 */
export const createGuestContact = async (
  payload: CreateGuestContactPayload
): Promise<GuestContactResponse> => {
  const response = await axiosAPI.post<GuestContactResponse>(
    `/guest-contacts`,
    payload
  );

  // Axios interceptor unwraps response.data, so response is already GuestContactResponse
  return response as unknown as GuestContactResponse;
};

/**
 * Update an existing guest contact by ID
 * @param id - The guest contact ID
 * @param payload - The guest contact data to update
 * @returns Promise resolving to the response
 */
export const updateGuestContact = async (
  id: string,
  payload: UpdateGuestContactPayload
): Promise<GuestContactResponse> => {
  const response = await axiosAPI.put<GuestContactResponse>(
    `/guest-contacts/${id}`,
    payload
  );

  // Axios interceptor unwraps response.data, so response is already GuestContactResponse
  return response as unknown as GuestContactResponse;
};

/**
 * Soft delete a guest contact by ID
 * @param id - The guest contact ID
 * @returns Promise resolving to the response
 */
export const deleteGuestContact = async (
  id: string
): Promise<GuestContactResponse> => {
  const response = await axiosAPI.delete<GuestContactResponse>(
    `/guest-contacts/${id}`
  );

  // Axios interceptor unwraps response.data, so response is already GuestContactResponse
  return response as unknown as GuestContactResponse;
};

/**
 * Hard delete a guest contact by ID
 * @param id - The guest contact ID
 * @returns Promise resolving to the response
 */
export const hardDeleteGuestContact = async (
  id: string
): Promise<GuestContactResponse> => {
  const response = await axiosAPI.delete<GuestContactResponse>(
    `/guest-contacts/${id}/hard`
  );

  // Axios interceptor unwraps response.data, so response is already GuestContactResponse
  return response as unknown as GuestContactResponse;
};
