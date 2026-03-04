const DEFAULT_PRODUCTION_URL = "https://aoapark.com";

function normalizeUrl(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) return "";

  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  return withProtocol.replace(/\/+$/, "");
}

export function getSiteBaseUrl(): string {
  const configuredBaseUrl = normalizeUrl(
    process.env.NEXT_PUBLIC_BASE_URL ?? ""
  );
  if (configuredBaseUrl) return configuredBaseUrl;

  const siteUrl = normalizeUrl(process.env.SITE_URL ?? "");
  if (siteUrl) return siteUrl;

  const vercelUrl = normalizeUrl(process.env.VERCEL_URL ?? "");
  if (vercelUrl) return vercelUrl;

  if (process.env.NODE_ENV === "development") {
    return "http://localhost:3000";
  }

  return DEFAULT_PRODUCTION_URL;
}
