import { z } from "zod";

export const guestDeleteAccountSchema = z.object({
  reason: z.string().trim().min(1, "Reason for deletion is required"),
});

export type GuestDeleteAccountFormInput = z.infer<
  typeof guestDeleteAccountSchema
>;
