import axiosAPI from "@/lib/api/axios";
import { Campaign, CampaignSubmission } from "@/schemas/home";
import { Response } from "@/types/common";

export const requests = {
  get campaigns() {
    return axiosAPI.get("/campaigns") as Promise<Response<Campaign[]>>;
  },
  async isOfferModalAvailable(campaignId: number): Promise<boolean> {
    try {
      const response = (await axiosAPI.get(
        `/campaigns/${campaignId}/check`
      )) as Response;
      if (response.success) return false;

      return true;
    } catch {
      return true;
    }
  },
  postCampaign(payload: CampaignSubmission) {
    return axiosAPI.post("/campaigns/submissions", payload);
  },
};
