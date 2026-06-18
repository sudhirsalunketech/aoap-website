import axiosAPI from "@/lib/api/axios";
import { getFromLocalStorage } from "@/lib/utils";
import { CartCountAPIResponse } from "@/types/cart";

export const cartRequests = {
  async getCartItemCount() {
    const cartId = getFromLocalStorage("CART_ID");

    return (await axiosAPI.get(
      `/cart/${cartId}/count`
    )) as CartCountAPIResponse;
  },
};
