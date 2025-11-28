import { z } from "zod";

import { RegisterFormSchema, LoginFormSchema } from "@/schemas/auth";

// Form input type (what react-hook-form works with)
export type RegisterFormInput = Omit<
  z.input<typeof RegisterFormSchema>,
  "dob"
> & {
  dob: Date | undefined;
};

// Form output type (what the schema validates to)
export type RegisterFormValues = z.infer<typeof RegisterFormSchema>;
export type LoginFormValues = z.infer<typeof LoginFormSchema>;
