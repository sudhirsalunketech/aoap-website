import axiosAPI from "@/lib/api/axios";
import { Campaign, CampaignSubmission } from "@/schemas/home";
import { Response } from "@/types/common";

export const requests = {
  get campaigns() {
    return axiosAPI.get("/campaigns") as Promise<Response<Campaign[]>>;
  },
  isOfferModalAvailable(campaignId: number) {
    return axiosAPI.get(`/campaigns/${campaignId}/check`);
  },
  postCampaign(payload: CampaignSubmission) {
    return axiosAPI.post("/campaigns/submissions", payload);
  },
};
