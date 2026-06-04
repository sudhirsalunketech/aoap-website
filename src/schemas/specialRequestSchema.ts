import { REQUEST_TAGS_CONFIG } from "@/constants/booking";
import {
  ETA_MAX_LENGTH,
  ETA_TIME_INVALID_MESSAGE,
  ETA_TOO_LONG_MESSAGE,
} from "@/constants/eta";
import { parseDate } from "@/lib/utils";
import { DateFormat } from "@/types/utils";
import { z } from "zod";

export const specialRequestFormSchema = z
  .object({
    earlyArrival: z.boolean(),
    specialOccasion: z.boolean(),
    dietary: z.boolean(),
    message: z.string(),
    iataNumber: z.string(),
    estimatedArrivalTime: z.string(),
  })
  .superRefine((data, ctx) => {
    const hasAnyInput =
      data.message.trim() ||
      data.iataNumber.trim() ||
      data.estimatedArrivalTime.trim() ||
      data.earlyArrival ||
      data.specialOccasion ||
      data.dietary;

    if (!hasAnyInput) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message:
          "Please fill in at least one field or select a preference before submitting.",
        path: ["message"],
      });
    }

    const etaTrimmed = data.estimatedArrivalTime.trim();
    if (!etaTrimmed) return;

    if (etaTrimmed.length > ETA_MAX_LENGTH) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: ETA_TOO_LONG_MESSAGE,
        path: ["estimatedArrivalTime"],
      });
      return;
    }

    try {
      parseDate(etaTrimmed, DateFormat.TIME_IN_12_HOURS);
    } catch {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: ETA_TIME_INVALID_MESSAGE,
        path: ["estimatedArrivalTime"],
      });
    }
  });

export type SpecialRequestFormValues = z.infer<typeof specialRequestFormSchema>;

export const specialRequestFormDefaultValues: SpecialRequestFormValues = {
  earlyArrival: false,
  specialOccasion: false,
  dietary: false,
  message: "",
  iataNumber: "",
  estimatedArrivalTime: "",
};

/** API requires non-empty memorable stay; use guest text or auto-generate from selections. */
export function buildMemorableStayForSubmit(
  input: SpecialRequestFormValues
): string {
  const trimmed = input.message.trim();
  if (trimmed) return trimmed;

  const tags = REQUEST_TAGS_CONFIG.filter(
    (tag) =>
      (tag.key === "earlyArrival" && input.earlyArrival) ||
      (tag.key === "specialOccasion" && input.specialOccasion) ||
      (tag.key === "dietarySpecifications" && input.dietary)
  ).map((tag) => tag.label);

  if (tags.length > 0) {
    return `Guest requested: ${tags.join(", ")}.`;
  }

  const extras: string[] = [];
  const iata = input.iataNumber?.trim();
  const eta = input.estimatedArrivalTime?.trim();
  if (iata) extras.push(`IATA # ${iata}`);
  if (eta) extras.push(`Estimated arrival ${eta}`);
  if (extras.length > 0) {
    return `Special request — ${extras.join("; ")}.`;
  }

  return "Special request submitted for this booking.";
}
