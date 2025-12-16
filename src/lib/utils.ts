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

/**
 * Get data from localStorage
 */
export const getFromLocalStorage = <T>(key: string): T | null => {
  if (typeof window === "undefined") return null;
  try {
    const item = localStorage.getItem(key);
    if (item === null) return null;
    return JSON.parse(item) as T;
  } catch (error) {
    console.error(`Error getting ${key} from localStorage:`, error);
    return null;
  }
};

/**
 * Set data to localStorage
 */
export const setToLocalStorage = <T>(key: string, value: T): void => {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error setting ${key} to localStorage:`, error);
  }
};

/**
 * Remove data from localStorage
 */
export const removeFromLocalStorage = (key: string): void => {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error(`Error removing ${key} from localStorage:`, error);
  }
};

/**
 * Extract error message from various error formats
 */
export const getErrorMessage = (
  err: unknown,
  fallbackMessage = "An error occurred"
): string => {
  const error = err as {
    response?: { status?: number; data?: { message?: string } };
    message?: string;
  };

  return error.response?.data?.message || error.message || fallbackMessage;
};
