import { ReactNode } from "react";
import { getMessages, setRequestLocale } from "next-intl/server";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import type { Metadata } from "next";
import LangAttributeSetter from "@/components/LangAttributeSetter";
import LocaleProvider from "./locale-provider";
import AuthBootstrap from "./AuthBootstrap";
import { ConfigProvider } from "@/components/common/ConfigProvider";
import { getServerConfig } from "@/lib/getServerConfig";

type Props = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// Helper to get base URL (adjust based on your deployment)
function getBaseUrl() {
  if (process.env.NEXT_PUBLIC_HOST_NAME) {
    return process.env.NEXT_PUBLIC_HOST_NAME;
  }
  // Fallback for development - in production, this should be your actual domain
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "http://localhost:3000";
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const baseUrl = getBaseUrl();

  // Generate alternate links for all locales
  // This creates hreflang tags for SEO
  const alternates: Metadata["alternates"] = {
    languages: {},
  };

  routing.locales.forEach((loc) => {
    // Construct the URL with locale prefix
    alternates.languages![loc] = `${baseUrl}/${loc}`;
  });

  return {
    metadataBase: new URL(baseUrl),
    alternates,
    // Add other locale-specific metadata here
    // You can customize title, description, etc. based on locale
    // title: locale === "es" ? "AOAP - Español" : "AOAP",
    // description: locale === "es" ? "..." : "...",
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);

  // Fetch messages and config in parallel for better performance
  const [messages, { config, error }] = await Promise.all([
    getMessages(),
    getServerConfig(),
  ]);

  return (
    <LocaleProvider locale={locale} messages={messages}>
      <LangAttributeSetter />
      <AuthBootstrap />
      <ConfigProvider initialConfig={config} error={error}>
        {children}
      </ConfigProvider>
    </LocaleProvider>
  );
}
