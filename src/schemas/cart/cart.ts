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

export const cartPricingComparisonItemSchema = z.object({
  cartItemId: z.string(),
  priceComparison: z.object({
    hasPriceChanged: z.boolean(),
    oldUnitPrice: z.number(),
    newUnitPrice: z.number(),
    priceDifference: z.number(),
    oldTotalPrice: z.number(),
    newTotalPrice: z.number(),
    totalDifference: z.number(),
  }),
});

export type CartPricingComparisonDataItem = z.input<
  typeof cartPricingComparisonItemSchema
>;

export const cartPricingComparisonSchema = z.object({
  hasAnyPriceChange: z.boolean(),
  itemsWithPriceChange: z.number(),
  items: z.array(cartPricingComparisonItemSchema),
});

export type CartPricingComparisonData = z.input<
  typeof cartPricingComparisonSchema
>;

export type CartItemUpdatePayload = z.infer<typeof cartItemUpdateSchema>;
