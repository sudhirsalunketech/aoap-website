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

type Props = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

function getBaseUrl() {
  if (process.env.NEXT_PUBLIC_HOST_NAME) {
    return process.env.NEXT_PUBLIC_HOST_NAME;
  }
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
  const baseUrl = getBaseUrl();

  return {
    metadataBase: new URL(baseUrl),
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);

  const messages = await getMessages();

  return (
    <LocaleProvider locale={locale} messages={messages}>
      <LangAttributeSetter />
      <AuthBootstrap />
      <ConfigProvider>{children}</ConfigProvider>
    </LocaleProvider>
  );
}
