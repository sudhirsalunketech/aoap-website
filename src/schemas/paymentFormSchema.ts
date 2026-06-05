import { getCurrencyFormat } from "@/lib/utils";
import { CheckoutPaymentOption } from "@/types/checkout/checkoutPayment";
import z from "zod";

export const getPaymentFormSchema = (depositAmount?: number, total?: number) =>
  z
    .object({
      customAmount: z.coerce
        .number({ message: "Please enter a valid amount" })
        .optional(),
      promoCode: z.string().optional(),
      agreeToTerms: z
        .boolean()
        .refine((val) => val === true, "Please agree to the terms"),
      emailUpdates: z.boolean(),
      selectedPaymentOption: z.enum(CheckoutPaymentOption),
    })
    .superRefine((val, ctx) => {
      const customAmount = val.customAmount;
      const selectedPaymentOption = val.selectedPaymentOption;

      if (customAmount && depositAmount && customAmount < depositAmount) {
        ctx.addIssue({
          code: "custom",
          message: `Custom amount cannot be less than deposit amount ${getCurrencyFormat(depositAmount)}`,
          path: ["customAmount"],
        });
      } else if (customAmount && total && customAmount > total) {
        ctx.addIssue({
          code: "custom",
          message: `Custom amount cannot be greater than total amount ${getCurrencyFormat(total)}`,
          path: ["customAmount"],
        });
      }
      if (
        selectedPaymentOption === CheckoutPaymentOption.Custom &&
        !customAmount
      ) {
        ctx.addIssue({
          code: "custom",
          message: "Please enter a valid amount",
          path: ["customAmount"],
        });
      }
    });

export type PaymentFormInput = z.input<ReturnType<typeof getPaymentFormSchema>>;
