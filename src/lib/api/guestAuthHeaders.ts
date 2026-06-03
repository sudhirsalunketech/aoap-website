export function buildGuestAuthHeaders(options?: {
  token?: string;
  guestId?: string;
}): Record<string, string> {
  const { token, guestId } = options ?? {};
  return {
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(guestId ? { "x-aoap-sub": guestId, "x-guest-id": guestId } : {}),
  };
}
