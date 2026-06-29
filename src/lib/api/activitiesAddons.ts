import axiosAPI from "./axios";

import type {
  AddActivitiesAddonToCartPayload,
  GetActivitiesAddonsParams,
  UpdateActivitiesAddonInCartPayload,
} from "@/types/addon";

export const fetchActivitiesAddonsList = (
  params: GetActivitiesAddonsParams
) => {
  const queryParams = new URLSearchParams({
    page: (params.page ?? 1).toString(),
    limit: (params.limit ?? 10).toString(),
  });

  if (params.search) queryParams.set("search", params.search);
  if (params.activityDate) queryParams.set("activityDate", params.activityDate);
  if (params.propertyId) queryParams.set("propertyId", params.propertyId);
  if (params.isAdminView != null) {
    queryParams.set("isAdminView", String(params.isAdminView));
  }
  params.subCategoryCodes?.forEach((code) =>
    queryParams.append("subCategoryCodes", code)
  );

  return axiosAPI.get("/master/addons/activities-addons/list", {
    params: queryParams,
  });
};

export const fetchActivitiesAddonDetails = (
  addonId: string,
  params?: { activityDate?: string; isAdminView?: boolean }
) => {
  const queryParams = new URLSearchParams();

  if (params?.activityDate) {
    queryParams.set("activityDate", params.activityDate);
  }
  if (params?.isAdminView != null) {
    queryParams.set("isAdminView", String(params.isAdminView));
  }

  return axiosAPI.get(`/master/addons/activities-addons/${addonId}`, {
    params: queryParams,
  });
};

export const addActivitiesAddonToCart = (
  payload: AddActivitiesAddonToCartPayload
) => {
  return axiosAPI.post("/master/addons/add-to-cart", payload);
};

export const updateActivitiesAddonInCart = (
  cartItemId: string,
  payload: UpdateActivitiesAddonInCartPayload
) => {
  return axiosAPI.put(`/master/addons/cart/${cartItemId}`, payload, {
    params: { cartId: payload.cartId },
  });
};

export const deleteActivitiesAddonFromCart = (cartItemId: string) => {
  return axiosAPI.delete(`/master/addons/cart/${cartItemId}`);
};
