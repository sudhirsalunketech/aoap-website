import axiosAPI from "@/lib/api/axios";
import { CartCountAPIResponse } from "@/types/cart";

export const cartRequests = {
  async getCartItemCount(cartId: string) {
    return (await axiosAPI.get(
      `/cart/${cartId}/count`
    )) as CartCountAPIResponse;
  },
  async getPricingComparison(cartId: string) {
    return await axiosAPI.get(`/cart/${cartId}/pricing-comparison`);
  },
};
