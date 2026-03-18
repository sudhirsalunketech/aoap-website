import axiosAPI from "./axios";

/*** Request Payload – Create / Update Saved Guest ***/
export type SavedGuestPayload = {
  guestOwnerId: string;
  firstName: string;
  lastName: string;
  displayName: string;
  email: string;
  mobile: string;
  dob: string;
  gender: "MALE" | "FEMALE" | "OTHER";
  isActive: boolean;
  createdBy: string;
};

/*** API Response Types ***/
export type SavedGuestApiResponse<T = unknown> = {
  statusCode: number;
  message: string;
  data?: T;
};

export type SavedGuestItem = {
  guestContactId: string;
  guestOwnerId: string;
  firstName: string;
  lastName: string;
  displayName: string;
  email: string;
  mobile: string;
  dob: string;
  gender: "MALE" | "FEMALE" | "OTHER";
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

export type GetSavedGuestsResponse = SavedGuestApiResponse<SavedGuestItem[]>;
export type CreateSavedGuestResponse = SavedGuestApiResponse<SavedGuestItem>;
export type UpdateSavedGuestResponse = SavedGuestApiResponse<SavedGuestItem>;
export type DeleteSavedGuestResponse = SavedGuestApiResponse<null>;

/*** API Call – Get Saved Guests ***/
export const fetchSavedGuests = async (
  ownerId?: string,
  page?: number,
  limit?: number
): Promise<GetSavedGuestsResponse> => {
  const baseUrl = ownerId ? `/guest-contacts/${ownerId}` : "/guest-contacts";
  const response = await axiosAPI.get<GetSavedGuestsResponse>(baseUrl, {
    params: { page, limit },
  });
  return response as unknown as GetSavedGuestsResponse;
};

/*** API Call – Create Saved Guest ***/
export const createSavedGuest = async (
  payload: SavedGuestPayload
): Promise<CreateSavedGuestResponse> => {
  const response = await axiosAPI.post<CreateSavedGuestResponse>(
    "/guest-contacts",
    payload
  );
  return response as unknown as CreateSavedGuestResponse;
};

/*** API Call – Update Saved Guest ***/
export const updateSavedGuest = async (
  id: string,
  payload: Partial<SavedGuestPayload>
): Promise<UpdateSavedGuestResponse> => {
  const response = await axiosAPI.put<UpdateSavedGuestResponse>(
    `/guest-contacts/${id}`,
    payload
  );
  return response as unknown as UpdateSavedGuestResponse;
};

/*** API Call – Delete Saved Guest ***/
export const deleteSavedGuest = async (
  id: string
): Promise<DeleteSavedGuestResponse> => {
  const response = await axiosAPI.delete<DeleteSavedGuestResponse>(
    `/guest-contacts/${id}/hard`
  );
  return response as unknown as DeleteSavedGuestResponse;
};
