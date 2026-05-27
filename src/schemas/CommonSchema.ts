import { NAME_MAX_LENGTH } from "@/data/checkoutFormData";
import z from "zod";

export const checkoutNameFieldSchema = (label: "First" | "Last") =>
  z
    .string()
    .min(1, `${label} Name is required.`)
    .max(
      NAME_MAX_LENGTH,
      `${label} Name must be at most ${NAME_MAX_LENGTH} characters.`
    )
    .regex(/^[A-Za-z\s-]+$/, `${label} Name can contain letters only.`);
