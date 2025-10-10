import { z } from "zod";

import { RegisterFormSchema, LoginFormSchema } from "@/schemas/auth";

export type RegisterFormValues = z.infer<typeof RegisterFormSchema>;
export type LoginFormValues = z.infer<typeof LoginFormSchema>;
