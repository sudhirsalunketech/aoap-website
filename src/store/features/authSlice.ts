import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { fetchUserProfile } from "@/lib/api/auth";

/** ---------------- Types ---------------- */

export type User = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  avatarUrl?: string | null;
  // add any fields your backend returns here (roles, etc.)
};

export type RegisterInput = {
  firstName: string;
  lastName: string;
  gender?: string;
  dob?: string; // ISO
  mobile?: string;
  email: string;
  password: string;
  confirmPassword: string;
  profilePic?: File | string;
};

export type LoginInput = {
  email: string;
  password: string;
};

type AuthState = {
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
};

const TOKEN_KEY = "token";

/** ---------------- Token helpers ---------------- */

const getToken = (): string | null => {
  if (typeof window === "undefined") return null;
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
};

const setToken = (token: string | null) => {
  if (typeof window === "undefined") return;
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    // ignore
  }
};

/** ---------------- Initial state ---------------- */

const initialState: AuthState = {
  user: null,
  token: null, // we’ll fill it after login/callback or via a bootstrap effect
  loading: false,
  error: null,
};

/** ---------------- Thunks ----------------
 * Adjust the response shapes if your API differs.
 * api.ts already sets baseURL and attaches token from localStorage if present.
 */

export const meThunk = createAsyncThunk<
  { user: User },
  void,
  { rejectValue: string }
>("auth/me", async (_arg, { rejectWithValue }) => {
  try {
    const { data } = await fetchUserProfile();
    return { user: data.user as User };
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
      state.user = null;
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
    // ME
    builder
      .addCase(meThunk.pending, (s) => {
        s.loading = true;
        s.error = null;
      })
      .addCase(meThunk.fulfilled, (s, { payload }) => {
        s.loading = false;
        s.user = payload.user;
        s.error = null;
      })
      .addCase(meThunk.rejected, (s, { payload }) => {
        s.loading = false;
        s.user = null; // if /me fails, assume unauth
        s.error = payload || "Unable to load profile.";
      });

    /** If you enabled logoutThunk above:
    builder
      .addCase(logoutThunk.fulfilled, (s) => {
        s.user = null;
        s.token = null;
        s.error = null;
        setToken(null);
      })
      .addCase(logoutThunk.rejected, (s, { payload }) => {
        // Even if server logout fails, clear client state
        s.user = null;
        s.token = null;
        s.error = payload || null;
        setToken(null);
      });
    */
  },
});

export const { logout, setTokenFromCallback, hydrateTokenFromStorage } =
  authSlice.actions;
export default authSlice.reducer;

export const selectAuth = (state: { auth: AuthState }) => state.auth;
export const selectUser = (state: { auth: AuthState }) => state.auth.user;
export const selectIsAuthed = (state: { auth: AuthState }) =>
  Boolean(state.auth.user || state.auth.token);
export const selectAuthLoading = (state: { auth: AuthState }) =>
  state.auth.loading;
export const selectAuthError = (state: { auth: AuthState }) => state.auth.error;
