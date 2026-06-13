import z from "zod";

import { CampaignStepType } from "@/types/home";
import { LIMITS } from "../proposalSchema";

export const campaignStepSchema = z.object({
  campaignStepId: z.number(),
  campaignId: z.number(),
  campaignStepType: z.nativeEnum(CampaignStepType),
  headline: z.string(),
  body: z.string(),
  label: z.string().nullable(),
  description: z.string(),
  buttonText: z.string().nullable(),
  images: z.array(z.string()),
  buttonUrl: z.string().nullable(),
  sortOrder: z.number(),
  isSkippable: z.boolean(),
});

export const campaignSchema = z.object({
  campaignId: z.number(),
  campaignName: z.string(),
  campaignPageUrls: z.array(z.string()),
  isVisible: z.boolean(),
  promoCode: z.string(),
  creditAmountDisplay: z.number(),
  startDate: z.string(),
  endDate: z.string(),
  delaySeconds: z.number(),
  dismissResurfaceDays: z.number(),
  createdAt: z.string(),
  updatedAt: z.string(),
  createdBy: z.string(),
  updatedBy: z.string(),
  steps: z.array(campaignStepSchema),
});

export type Campaign = z.infer<typeof campaignSchema>;
export type CampaignStep = z.infer<typeof campaignStepSchema>;

export type OfferDialogStepFormValues = {
  email: string | undefined;
  phoneNumber: string | undefined;
};
export const defaultOfferDialogValues = {
  email: undefined,
  phoneNumber: undefined,
};

const phoneMinMessage = `Phone number must be at least ${LIMITS.PHONE_MIN}`;
const phoneMaxMessage = `Phone number must be at most ${LIMITS.PHONE_MAX}`;

export function phoneLengthSuperRefine(
  val: string | undefined,
  ctx: z.RefinementCtx
) {
  if (val === "") return;

  if (val !== undefined && val.length < LIMITS.PHONE_MIN) {
    ctx.addIssue({
      code: "custom",
      message: phoneMinMessage,
    });
  }

  if (val !== undefined && val.length > LIMITS.PHONE_MAX) {
    ctx.addIssue({
      code: "custom",
      message: phoneMaxMessage,
    });
  }
}

export function getOfferDialogStepSchema(
  step: Pick<CampaignStep, "campaignStepType" | "isSkippable">
) {
  const emailMessage = "Please enter a valid email address";
  const isEmailOptional =
    step.isSkippable || step.campaignStepType !== CampaignStepType.EMAIL;
  const emailSchema = isEmailOptional
    ? z.email({ message: emailMessage }).optional()
    : z.email({ message: emailMessage });

  const isPhoneOptional =
    step.isSkippable || step.campaignStepType !== CampaignStepType.PHONE;

  const phoneNumberSchema = isPhoneOptional
    ? z.string().optional().superRefine(phoneLengthSuperRefine)
    : z.string().superRefine((val, ctx) => {
        if (!val || val === "") {
          ctx.addIssue({
            code: "custom",
            message: phoneMinMessage,
          });
          return;
        }

        phoneLengthSuperRefine(val, ctx);
      });

  return z.object({
    email: emailSchema,
    phoneNumber: phoneNumberSchema,
  });
}

export type CampaignSubmission = {
  campaignId: number;
  email?: string;
  phoneNo?: string;
  currentStepId: number;
};
