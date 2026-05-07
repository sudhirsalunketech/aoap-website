import type { PhoneDialCountryOption } from "@/lib/phone/phoneDialCountryOptions";
import {
  checkoutSchema,
  loginSchema,
} from "@/components/checkout/schema/checkoutFormSchemas";
import { z } from "zod";

export type CountryOption = PhoneDialCountryOption;
export type LoginFormValues = z.infer<typeof loginSchema>;
export type CheckoutFormValues = z.infer<typeof checkoutSchema>;
