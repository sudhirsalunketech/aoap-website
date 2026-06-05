import z from "zod";

export const checkoutPartialPaymentValidationSchema = z.object({
  partialPaymentEnabled: z.boolean(),
  requiresFullPayment: z.boolean(),
  daysUntilCheckIn: z.number(),
  quoteTtlMinutes: z.number(),
  depositPercent: z.number(),
  fullPrepaymentDays: z.number(),
});

export const checkoutPartialPaymentValidationApiSchema = z.object({
  status: z.boolean().optional(),
  message: z.string().optional(),
  data: checkoutPartialPaymentValidationSchema,
});

export type CheckoutPartialPaymentValidationApi = z.input<
  typeof checkoutPartialPaymentValidationApiSchema
>;

export type CheckoutPartialPaymentValidation = z.input<
  typeof checkoutPartialPaymentValidationSchema
>;
