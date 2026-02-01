import { z } from "zod";

// 1. Define the Interface manually to force strict types
export interface ProposalFormValues {
  startDate: string;
  endDate: string;
  adultGuests: number;
  childrenGuests: number;
  eventType: string;
  activities: string;
  description: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  companyName: string;
  title: string;
  terms: boolean;
}

// 2. Schema validates the interface
export const proposalSchema = z.object({
  startDate: z.string().min(1, "Required"),
  endDate: z.string().min(1, "Required"),
  // Using .catch(0) ensures it is ALWAYS a number, never unknown
  adultGuests: z.coerce.number().min(1, "At least 1 guest").catch(0),
  childrenGuests: z.coerce.number().default(0),
  eventType: z.string().min(1, "Required"),
  activities: z.string().min(1, "Required"),
  description: z.string().min(10, "Provide more details"),
  firstName: z.string().min(1, "Required"),
  lastName: z.string().min(1, "Required"),
  phone: z.string().min(10, "Required"),
  email: z.string().email("Invalid email"),
  companyName: z.string().min(1, "Required"),
  title: z.string().min(1, "Required"),
  terms: z.boolean().refine((val) => val === true, "Required"),
});
