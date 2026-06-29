import axiosAPI from "./axios";

import { ResendOtpChannel } from "@/types/auth";
export type GuestProfile = {
  profileId: string;
  firstName: string;
  lastName: string;
  dob: string;
  profilePicUrl: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  preferences: Record<string, unknown>; // arbitrary JSON
  isActive: boolean;
  authProvider?: string;
  hasPassword?: boolean;
  createdAt?: string; // ISO date
  updatedAt?: string; // ISO date
};

export type GuestContact = {
  guestId: string;
  email: string;
  mobile: string;
  isRegistered: boolean;
  isEmailVerified: boolean;
  isMobileVerified: boolean;
  isActive: boolean;
  isPromotionsOptIn: boolean;
  isWhatsappOptIn: boolean;
  /** True when the guest has an email/password login; false for OAuth-only accounts. */
  hasPassword?: boolean;
};

export type GuestProfileData = GuestProfile & {
  guest: GuestContact;
};

export type GetGuestProfileResponse = {
  data: GuestProfileData;
};

export type ChangeGuestPasswordPayload = {
  currentPassword: string;
  newPassword: string;
};

export type SetGuestPasswordPayload = {
  newPassword: string;
  confirmPassword: string;
};

export type GuestPasswordResponse = {
  statusCode: number;
  message?: string;
};

/**
 * Fetch authenticated guest profile data.
 * Uses JWT token from localStorage (handled by axios interceptor).
 */
export const getGuestProfile = async (): Promise<GetGuestProfileResponse> => {
  const response =
    await axiosAPI.get<GetGuestProfileResponse>("/guest/profile");

  // Axios interceptor unwraps response.data, so response is already GetGuestProfileResponse
  return response as unknown as GetGuestProfileResponse;
};

export type UpdateGuestProfileResponse = {
  status?: string;
  message?: string;
};

export type ChangeGuestPasswordResponse = {
  statusCode?: string | number;
  status?: string;
  message?: string;
};

export type DeleteGuestAccountResponse = {
  statusCode?: string | number;
  message?: string;
  data?: {
    guestId?: string;
  };
};

export type DeleteGuestAccountPayload = {
  deleteReason: string;
};

/**
 * Update guest profile (authenticated user's profile)
 * Uses JWT token from localStorage (handled by axios interceptor)
 * @param payload - The profile data to update
 */
export const updateGuestProfile = async (
  payload: FormData
): Promise<UpdateGuestProfileResponse> => {
  const response = await axiosAPI.put<UpdateGuestProfileResponse>(
    `/guest/profile`,
    payload
  );
  return response as unknown as UpdateGuestProfileResponse;
};

/**
 * Change authenticated guest password
 * Uses JWT token from localStorage (handled by axios interceptor)
 * @param payload - The current and new password values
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
  return response as unknown as ChangeGuestPasswordResponse;
};
/**
 * Set password for guests who signed up via OAuth and do not yet have one.
 */
export const setGuestPassword = async (
  payload: SetGuestPasswordPayload
): Promise<GuestPasswordResponse> => {
  const response = await axiosAPI.post<GuestPasswordResponse>(
    "/guest/set-password",
    payload
  );
  return response as unknown as GuestPasswordResponse;
};

/**
 * Soft delete authenticated guest account.
 * Sets account as inactive on the server.
 */
export const deleteGuestAccount = async (
  payload: DeleteGuestAccountPayload
): Promise<DeleteGuestAccountResponse> => {
  const response = await axiosAPI.delete<DeleteGuestAccountResponse>(
    "/guest/account",
    { data: payload }
  );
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

export type SendOtpPayload = {
  guestId?: string;
  type: ResendOtpChannel;
  email?: string;
  mobile?: string;
};

/**
 * Send OTP for email or mobile (JWT protected).
 * Guest id comes from JWT; optional body guestId must match the authenticated guest.
 */
export const sendOtp = async (payload: SendOtpPayload, authToken?: string) => {
  const response = await axiosAPI.post("/guest/send/otp", payload, {
    ...(authToken ? { headers: { Authorization: `Bearer ${authToken}` } } : {}),
  });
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

export type RestoreAccountOtpPayload = {
  msscord: string;
  email: string;
  mobile: string;
  type: ResendOtpChannel;
};

export type RestoreAccountVerifyOtpPayload = RestoreAccountOtpPayload & {
  otp: string;
};

export type RestoreAccountOtpResponse = {
  statusCode?: number;
  message?: string;
};

/**
 * Send OTP to restore a deleted guest account.
 * Public endpoint — validates msscord from the deletion email link.
 */
export const sendRestoreAccountOtp = async (
  payload: RestoreAccountOtpPayload
): Promise<RestoreAccountOtpResponse> => {
  const response = await axiosAPI.post<RestoreAccountOtpResponse>(
    "/guest/account/restore/send-otp",
    payload
  );
  return response as unknown as RestoreAccountOtpResponse;
};

/**
 * Verify OTP and restore a deleted guest account.
 * Public endpoint — reactivates the account on success.
 */
export const verifyRestoreAccountOtp = async (
  payload: RestoreAccountVerifyOtpPayload
): Promise<RestoreAccountOtpResponse> => {
  const response = await axiosAPI.post<RestoreAccountOtpResponse>(
    "/guest/account/restore/verify-otp",
    payload
  );
  return response as unknown as RestoreAccountOtpResponse;
};
