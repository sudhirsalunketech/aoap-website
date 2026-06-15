import { ReactNode, useEffectEvent } from "react";
import { getMessages, setRequestLocale } from "next-intl/server";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import type { Metadata } from "next";
import LangAttributeSetter from "@/components/LangAttributeSetter";
import LocaleProvider from "./locale-provider";
import AuthBootstrap from "./AuthBootstrap";
import { ConfigProvider } from "@/components/common/ConfigProvider";
import { getSiteBaseUrl } from "@/lib/seo/site-url";
import { CartProvider } from "@/components/common/CartProvider";

type Props = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  return {
    metadataBase: new URL(getSiteBaseUrl()),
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
      <ConfigProvider>
        <CartProvider>{children}</CartProvider>
      </ConfigProvider>
    </LocaleProvider>
  );
}
