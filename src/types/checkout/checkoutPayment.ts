/** Checkout payment option (UI state for full / deposit / custom). */
export enum CheckoutPaymentOption {
  Full = "full",
  Deposit = "deposit",
  Custom = "custom",
}

export enum CurrencyEnum {
  USD = "USD",
}

export enum SendPartialPaymentRequestPaymentType {
  FULL_AMOUNT = "FULL_AMOUNT",
  DEPOSIT = "DEPOSIT",
  CUSTOM_AMOUNT = "CUSTOM_AMOUNT",
}
export type PartialPaymentRequestResponse = {
  status: boolean;
  message: string;
  data: {
    paymentQuoteId: string;
  };
};
