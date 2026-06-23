import z from "zod";

export const cartItemUpdateSchema = z.object({
  cartItemId: z.number(),
  cartId: z.number(),
  productId: z.number(),
  unitId: z.number(),
  quantity: z.number(),
  durationUnit: z.string(),
  startDate: z.string(),
  endDate: z.string(),
  guestsCount: z.number(),
  attribute: z.object({
    adult: z.number(),
    child: z.number(),
    pet: z.number(),
  }),
});

export type CartItemUpdatePayload = z.infer<typeof cartItemUpdateSchema>;
