import axiosAPI from "@/lib/api/axios";

export function getPartialPaymentValidations(cartId: string) {
  return axiosAPI.get(`/carts/${cartId}/partial-payment-rules`);
}

export function setPartialPayment(payload: Record<string, unknown>) {
  return axiosAPI.post(`/partial-payment/calculate-payment`, payload);
}
