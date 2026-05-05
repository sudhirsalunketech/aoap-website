import { ResendOtpChannel } from "@/types/auth";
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
  // mobile: string;
  profilePic: string;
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

export type ChangeGuestPasswordPayload = {
  currentPassword: string;
  newPassword: string;
};

export type ChangeGuestPasswordResponse = {
  success?: boolean;
  message?: string;
  statusCode?: number;
};

export type DeleteGuestAccountResponse = {
  success?: boolean;
  message?: string;
  statusCode?: number;
};

/**
 * Fetch guest by ID from the API
 * @param id - The guest ID
 * @returns Promise resolving to the guest data
 * @throws Error with 404 status if guest not found
 */
export const getGuestById = async (
  id: string
): Promise<GetGuestByIdResponse> => {
  const response = await axiosAPI.get<GetGuestByIdResponse>(
    `/master/guests/${id}`
  );

  // Axios interceptor unwraps response.data, so response is already GetGuestByIdResponse
  return response as unknown as GetGuestByIdResponse;
};

/**
 * Fetch authenticated guest profile data.
 * Uses JWT token from localStorage (handled by axios interceptor).
 */
export const getGuestProfile = async (): Promise<GetGuestByIdResponse> => {
  const response = await axiosAPI.get<GetGuestByIdResponse>("/guest/profile");

  // Axios interceptor unwraps response.data, so response is already GetGuestByIdResponse
  return response as unknown as GetGuestByIdResponse;
};

/**
 * Update guest profile (authenticated user's profile)
 * Uses JWT token from localStorage (handled by axios interceptor)
 * @param payload - The profile data to update
 * @returns Promise resolving to the updated guest data
 */
export const updateGuestProfile = async (
  payload: UpdateGuestProfilePayload
): Promise<UpdateGuestProfileResponse> => {
  const response = await axiosAPI.put<UpdateGuestProfileResponse>(
    `/guest/profile`,
    payload
  );

  // Axios interceptor unwraps response.data, so response is already UpdateGuestProfileResponse
  return response as unknown as UpdateGuestProfileResponse;
};

/**
 * Change authenticated guest password
 * Uses JWT token from localStorage (handled by axios interceptor)
 * @param payload - The current and new password values
 * @returns Promise resolving to the change password response
 */
export const changeGuestPassword = async (
  payload: ChangeGuestPasswordPayload
): Promise<ChangeGuestPasswordResponse> => {
  // Send both key shapes to support backend contract differences.
  const requestPayload = {
    currentPassword: payload.currentPassword,
    oldPassword: payload.currentPassword,
    newPassword: payload.newPassword,
  };
  const response = await axiosAPI.post<ChangeGuestPasswordResponse>(
    "/guest/change-password",
    requestPayload
  );

  // Axios interceptor unwraps response.data, so response is already ChangeGuestPasswordResponse
  return response as unknown as ChangeGuestPasswordResponse;
};

/**
 * Soft delete authenticated guest account.
 * Sets account as inactive on the server.
 */
export const deleteGuestAccount =
  async (): Promise<DeleteGuestAccountResponse> => {
    const response =
      await axiosAPI.delete<DeleteGuestAccountResponse>("/guest/account");

    // Axios interceptor unwraps response.data, so response is already DeleteGuestAccountResponse
    return response as unknown as DeleteGuestAccountResponse;
  };

// Sign Up Types
export type SignUpPayload = {
  firstName: string;
  lastName: string;
  email: string;
  dob?: string;
  mobile: string;
  password: string;
  isPromotionsOptIn: boolean;
  isWhatsappOptIn: boolean;
};

export type SignUpResponse = {
  redirectUrl: string;
  notification: {
    success: boolean;
    message: string;
  };
};

/**
 * Sign up a new guest
 * @param payload - The signup data (email, mobile, password)
 * @returns Promise resolving to the signup response
 */
export const signUpGuest = async (
  payload: SignUpPayload
): Promise<SignUpResponse> => {
  const response = await axiosAPI.post<SignUpResponse>(
    "/guest/signup",
    payload
  );

  // Axios interceptor unwraps response.data, so response is already SignUpResponse
  return response as unknown as SignUpResponse;
};

// Sign In Types
export type SignInPayload = {
  email: string;
  password: string;
};

export type SignInVerification = {
  emailVerified: boolean;
  mobileVerified: boolean;
  emailOtpSent: boolean;
  mobileOtpSent: boolean;
};

export type SignInResponse = {
  redirectUrl?: string;
  verification?: SignInVerification;
  data?: {
    redirectUrl?: string;
    verification?: SignInVerification;
  };
};

export type MobileLoginPayload = {
  mobile: string;
};

export type MobileLoginResponse = {
  redirectUrl?: string;
  token?: string;
  accessToken?: string;
  message?: string;
  data?: {
    redirectUrl?: string;
    token?: string;
    accessToken?: string;
  };
};

export type VerifyMobileLoginOtpPayload = {
  mobile: string;
  otp: string;
};

/**
 * Sign in a guest with email and password
 * @param payload - The signin data (email, password)
 * @returns Promise resolving to the signin response
 */
export const signInGuest = async (
  payload: SignInPayload
): Promise<SignInResponse> => {
  const response = await axiosAPI.post<SignInResponse>(
    "/guest/signin",
    payload
  );

  // Axios interceptor unwraps response.data, so response is already SignInResponse
  return response as unknown as SignInResponse;
};

/**
 * Start mobile login and trigger OTP delivery.
 */
export const loginGuestWithMobile = async (
  payload: MobileLoginPayload
): Promise<MobileLoginResponse> => {
  const response = await axiosAPI.post<MobileLoginResponse>(
    "/guest/login-mobile",
    payload
  );

  return response as unknown as MobileLoginResponse;
};

/**
 * Verify mobile OTP for login flow.
 */
export const verifyMobileLoginOtp = async (
  payload: VerifyMobileLoginOtpPayload,
  authToken?: string
): Promise<MobileLoginResponse> => {
  const response = await axiosAPI.post<MobileLoginResponse>(
    "/guest/login-mobile/verify",
    payload,
    {
      ...(authToken
        ? { headers: { Authorization: `Bearer ${authToken}` } }
        : {}),
    }
  );

  return response as unknown as MobileLoginResponse;
};

// OTP Verification Types
export type VerifyOtpPayload = {
  type: "EMAIL" | "MOBILE";
  otp: string;
};

export type ResendOtpPayload = {
  type?: ResendOtpChannel;
  email?: string;
  mobile?: string;
};

/**
 * Verify OTP for a single channel (EMAIL or MOBILE)
 * @param payload - The OTP payload for the selected channel
 * @returns Promise resolving to the verify response
 */
export const verifyOtp = async (
  payload: VerifyOtpPayload,
  authToken?: string
) => {
  const headers = authToken
    ? { headers: { Authorization: `Bearer ${authToken}` } }
    : {};

  const buildVerifyPayload = (
    verificationType: VerifyOtpPayload["type"] | "PHONE"
  ) => ({
    type: verificationType,
    otp: payload.otp,
  });

  try {
    return await axiosAPI.post(
      "/guest/verify/otp",
      buildVerifyPayload(payload.type),
      headers
    );
  } catch (error) {
    // Some environments accept PHONE instead of MOBILE.
    if (payload.type === "MOBILE") {
      return axiosAPI.post(
        "/guest/verify/otp",
        buildVerifyPayload("PHONE"),
        headers
      );
    }
    throw error;
  }
};

export type VerifyBatchOtpPayload = {
  emailOtp?: string;
  mobileOtp?: string;
};

/**
 * Verify email and/or mobile OTP in one request (`/guest/verify/otp/batch`).
 * Provide at least one of `emailOtp` or `mobileOtp`.
 * @param payload - OTP code(s) for the channel(s) being verified
 * @param authToken - The registration/session token
 */
export const verifyBatchOtp = async (
  payload: VerifyBatchOtpPayload,
  authToken?: string
) => {
  const response = await axiosAPI.post("/guest/verify/otp/batch", payload, {
    ...(authToken ? { headers: { Authorization: `Bearer ${authToken}` } } : {}),
  });
  return response;
};

/**
 * Resend OTP for email/mobile channel or both.
 * - EMAIL: pass { type: "EMAIL", email }
 * - MOBILE/PHONE: pass { type: "MOBILE" | "PHONE", mobile }
 * - Omit type: pass email and/or mobile to resend available channels
 * @param payload - Resend OTP payload
 * @returns Promise resolving to the resend response
 */
export const resendOtp = async (
  payload: ResendOtpPayload,
  authToken?: string
) => {
  const response = await axiosAPI.post("/guest/resend/otp", payload, {
    ...(authToken ? { headers: { Authorization: `Bearer ${authToken}` } } : {}),
  });
  return response;
};

// Edit Contact Types
export type RequestEditContactPayload = {
  email?: string;
  mobile?: string;
};

/**
 * Request to edit contact info (email/mobile).
 * Validates the new value is not a duplicate before accepting.
 * @param payload - The contact fields to update
 * @returns Promise resolving to the response
 */
export const requestEditContact = async (
  payload: RequestEditContactPayload,
  authToken?: string
) => {
  const response = await axiosAPI.post("/guest/request-edit-contact", payload, {
    ...(authToken ? { headers: { Authorization: `Bearer ${authToken}` } } : {}),
  });
  return response;
};

// Booking Request Types
export type BookingRequestPayload = {
  bookingId: string;
  bookingRequestSubject: string;
  bookingRequestMessage: string;
  bookingRequestStatus: string;
  bookingRequestRaiseType: string;
  bookingRequestRaiseBy: string;
  bookingDate: string;
  specialRequestEarlyArrival: boolean;
  specialRequestSpecialOccasion: boolean;
  specialRequestDietary: boolean;
  specialRequestIataNumber: string;
  specialRequestEstimatedArrival: string;
};

/**
 * Submit a special/booking request
 * @param payload - The booking request data
 * @returns Promise resolving to the booking request response
 */
export const submitBookingRequest = async (payload: BookingRequestPayload) => {
  const response = await axiosAPI.post("/booking-requests", payload);
  return response;
};

// Forgot / Reset Password
export type ResetPasswordPayload = {
  email: string;
};

export type ResetPasswordResponse = {
  resetUrl: string;
  message?: string;
};

/**
 * Request a password reset email.
 * Sends a reset link to the provided email address.
 */
export const resetGuestPassword = async (
  payload: ResetPasswordPayload
): Promise<ResetPasswordResponse> => {
  const response = await axiosAPI.post<ResetPasswordResponse>(
    "/guest/reset/password",
    payload
  );
  return response as unknown as ResetPasswordResponse;
};

/**
 * Validate token .
 * Checks for token validity expired or active.
 */

export type ValidateTokenResponse = {
  statusCode: number;
  message: string;
};

export const ValidateToken = async (token: string) => {
  const response = await axiosAPI.get("/guest/reset/password/validate", {
    params: { token: token },
  });
  return response as unknown as ValidateTokenResponse;
};

export type changePasswordPayload = {
  token: string;
  newPassword: string;
  confirmPassword: string;
};
export type ChangePasswordResponse = {
  statusCode: number;
  message: string;
};
/**
 * Set new password.
 * Sets new password with token,email and newPasswod.
 */
export const SetNewPassword = async (payload: changePasswordPayload) => {
  const response = await axiosAPI.post(
    "/guest/reset/password/confirm",
    payload
  );
  return response as unknown as ChangePasswordResponse;
};
