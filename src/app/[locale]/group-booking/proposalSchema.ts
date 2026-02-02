import { z } from "zod";

export const proposalSchema = z.object({
  startDate: z.string().min(1, "Required"),
  endDate: z.string().min(1, "Required"),
  // z.coerce fixes the "unknown to number" error
  adultGuests: z.coerce.number(),
  childrenGuests: z.coerce.number().optional(),
  eventType: z.string().min(1, "Required"),
  activities: z.string().min(1, "Required"),
  description: z.string().min(10, "Provide more details"),
  firstName: z.string().min(1, "Required"),
  lastName: z.string().min(1, "Required"),
  phone: z.string().min(10, "Required"),
  email: z.string().email("Invalid email"),
  companyName: z.string().min(1, "Required"),
  title: z.string().min(1, "Required"),
  terms: z.boolean().refine((val) => val === true, "Must accept terms"),
});

export type ProposalFormValues = z.infer<typeof proposalSchema>;
