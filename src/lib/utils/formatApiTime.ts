import { format, isValid, parse } from "date-fns";

export function formatApiTimeForDisplay(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "";

  const formats = ["h:mm:ss a", "h:mm a", "HH:mm:ss", "HH:mm"];

  for (const pattern of formats) {
    const parsed = parse(trimmed, pattern, new Date());
    if (isValid(parsed)) {
      return format(parsed, pattern.includes("a") ? "h:mm a" : "HH:mm");
    }
  }

  return "";
}
