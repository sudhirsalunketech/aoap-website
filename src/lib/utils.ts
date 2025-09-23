import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const deepClone = <T>(obj: T): T => {
  try {
    if (typeof obj === "object") {
      return JSON.parse(JSON.stringify(obj));
    }
  } catch (error) {
    console.log("Deep clone error:", error);
  }
  return obj;
};
