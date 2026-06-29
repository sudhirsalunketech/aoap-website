import { fetchUserProfile } from "@/lib/api/auth";
import { AUTH_TOKEN_KEY, GUEST_ID_KEY } from "@/lib/constants";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

/** ---------------- Types ---------------- */

/** Normalized guest profile — works for both Google login & manual login responses */
export type GuestProfile = {
  guestId: string;
  email: string;
  mobile: string | null;
  firstName: string | null;
  lastName: string | null;
  profilePicUrl: string | null;
  gender: string | null;
  dob: string | null;
  isEmailVerified: boolean;
  isMobileVerified: boolean;
  authProvider?: string | null;
  addressLine1: string | null;
  addressLine2: string | null;
  city: string | null;
  state: string | null;
  country: string | null;
  postalCode: string | null;
};

type AuthState = {
  profile: GuestProfile | null;
  token: string | null;
  loading: boolean;
  error: string | null;
};

/** ---------------- Token helpers ---------------- */

const getToken = (): string | null => {
  if (typeof window === "undefined") return null;
  try {
    return localStorage.getItem(AUTH_TOKEN_KEY);
  } catch {
    return null;
  }
};

const setToken = (token: string | null) => {
  if (typeof window === "undefined") return;
  try {
    if (token) localStorage.setItem(AUTH_TOKEN_KEY, token);
    else localStorage.removeItem(AUTH_TOKEN_KEY);
  } catch {
    // ignore
  }
};

/** ---------------- Profile normalizer ---------------- */

/**
 * API may return ISO datetimes, "DD-MM-YYYY", "DD/MM/YYYY", etc.
 * HTML date inputs need YYYY-MM-DD (see YourDetailsView normalizeDobForInput).
 */
function normalizeDobForProfile(raw: unknown): string | null {
  if (raw == null) return null;
  const s = String(raw).trim();
  if (!s) return null;

  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;

  const yearFirstMatch = s.match(
    /^(\d{4})[-/](\d{1,2})[-/](\d{1,2})(?:\s|T|$)/
  );
  if (yearFirstMatch) {
    const [, year, month, day] = yearFirstMatch;
    return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
  }

  const dayFirstMatch = s.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/);
  if (dayFirstMatch) {
    const [, day, month, year] = dayFirstMatch;
    return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
  }

  const parsed = Date.parse(s);
  if (Number.isNaN(parsed)) return null;
  return new Date(parsed).toISOString().slice(0, 10);
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function normalizeProfile(apiData: any): GuestProfile {
  // apiData is the inner `data` object from the API response
  // Both Google & manual login responses share the same shape:
  //   { guest: { guestId, email, mobile, profile? }, firstName, lastName, ... }
  const guest = apiData?.guest ?? {};
  const mergedProfile =
    apiData?.guest?.profile ?? apiData?.profile ?? apiData ?? {};
  const profileRecord = mergedProfile as Record<string, unknown>;
  const guestRecord = guest as Record<string, unknown>;
  const dobCandidate =
    mergedProfile?.dob ??
    (typeof profileRecord.dateOfBirth === "string"
      ? profileRecord.dateOfBirth
      : undefined) ??
    (typeof guestRecord.dob === "string" ? guestRecord.dob : undefined) ??
    (typeof guestRecord.dateOfBirth === "string"
      ? guestRecord.dateOfBirth
      : undefined) ??
    apiData?.dob;

  return {
    guestId: String(guest.guestId ?? ""),
    email: guest.email ?? apiData?.email ?? "",
    mobile: guest.mobile ?? null,
    firstName: mergedProfile?.firstName ?? apiData?.firstName ?? null,
    lastName: mergedProfile?.lastName ?? apiData?.lastName ?? null,
    profilePicUrl:
      mergedProfile?.profilePicUrl ?? apiData?.profilePicUrl ?? null,
    gender: mergedProfile?.gender ?? apiData?.gender ?? null,
    dob: normalizeDobForProfile(dobCandidate),
    isEmailVerified: guest.isEmailVerified ?? false,
    isMobileVerified: guest.isMobileVerified ?? false,
    authProvider: guest.authProvider ?? apiData?.authProvider ?? null,
    addressLine1: mergedProfile?.addressLine1 ?? apiData?.addressLine1 ?? null,
    addressLine2: mergedProfile?.addressLine2 ?? apiData?.addressLine2 ?? null,
    city: mergedProfile?.city ?? apiData?.city ?? null,
    state: mergedProfile?.state ?? apiData?.state ?? null,
    country: mergedProfile?.country ?? apiData?.country ?? null,
    postalCode: mergedProfile?.postalCode ?? apiData?.postalCode ?? null,
  };
}

/** ---------------- Initial state ---------------- */

const initialState: AuthState = {
  profile: null,
  token: null,
  loading: false,
  error: null,
};

/** ---------------- Thunks ---------------- */

/** Fetch guest profile from API, normalize, and store guestId in localStorage */
export const fetchProfileThunk = createAsyncThunk<
  GuestProfile,
  void,
  { rejectValue: string }
>("auth/fetchProfile", async (_arg, { rejectWithValue }) => {
  try {
    // fetchUserProfile() returns { statusCode, data: { guest: {...}, firstName, ... } }
    // axios interceptor unwraps outer response.data, so we get { statusCode, data }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const res = (await fetchUserProfile()) as any;
    const profile = normalizeProfile(res?.data ?? res);

    // Also keep guestId in localStorage for the 401 refresh interceptor
    if (profile.guestId) {
      localStorage.setItem(GUEST_ID_KEY, profile.guestId);
    }

    return profile;
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Failed to fetch profile.";
    return rejectWithValue(errorMessage);
  }
});

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    /** Use for client-only logout or to clear stale state */
    logout(state) {
      state.profile = null;
      state.token = null;
      state.error = null;
      setToken(null);
    },
    /** Call this after your /callback stores the token in localStorage */
    setTokenFromCallback(state, action: PayloadAction<string>) {
      state.token = action.payload;
      setToken(action.payload);
    },
    /** If you bootstrap token at app start (AuthBootstrap), you can set it here */
    hydrateTokenFromStorage(state) {
      const t = getToken();
      state.token = t;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProfileThunk.pending, (s) => {
        s.loading = true;
        s.error = null;
      })
      .addCase(fetchProfileThunk.fulfilled, (s, { payload }) => {
        s.loading = false;
        s.profile = payload;
        s.error = null;
      })
      .addCase(fetchProfileThunk.rejected, (s, { payload }) => {
        s.loading = false;
        s.profile = null;
        s.error = payload || "Unable to load profile.";
      });
  },
});

export const { logout, setTokenFromCallback, hydrateTokenFromStorage } =
  authSlice.actions;
export default authSlice.reducer;

export const selectAuth = (state: { auth: AuthState }) => state.auth;
export const selectProfile = (state: { auth: AuthState }) => state.auth.profile;
export const selectIsAuthed = (state: { auth: AuthState }) =>
  Boolean(state.auth.profile || state.auth.token);
export const selectAuthLoading = (state: { auth: AuthState }) =>
  state.auth.loading;
export const selectAuthError = (state: { auth: AuthState }) => state.auth.error;
export const selectIsOtpFullyVerified = (state: { auth: AuthState }) => {
  const profile = state.auth.profile;
  if (!profile) return true;
  return profile.isEmailVerified && profile.isMobileVerified;
};
