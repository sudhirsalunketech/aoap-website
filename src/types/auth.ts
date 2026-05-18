import { z } from "zod";

import { LoginFormSchema, RegisterFormSchema } from "@/schemas/auth";

// Form input type (what react-hook-form works with)
export type RegisterFormInput = Omit<
  z.input<typeof RegisterFormSchema>,
  "dob"
> & {
  dob: Date | undefined;
};

/** Channel flag for `/guest/resend/otp` (and aligns with backend string literals). */
export enum ResendOtpChannel {
  EMAIL = "EMAIL",
  MOBILE = "MOBILE",
  PHONE = "PHONE",
}

// Form output type (what the schema validates to)
export type RegisterFormValues = z.infer<typeof RegisterFormSchema>;
export type LoginFormValues = z.infer<typeof LoginFormSchema>;
