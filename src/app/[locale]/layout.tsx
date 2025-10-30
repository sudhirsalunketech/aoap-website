import { ReactNode } from "react";
import { getMessages, setRequestLocale } from "next-intl/server";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { Syne } from "next/font/google";
import { routing } from "@/i18n/routing";
import LocaleProvider from "./locale-provider";
import AuthBootstrap from "./AuthBootstrap";

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-syne',
});

type Props = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params; // 👈 just use params directly

  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);

  const messages = await getMessages();

  return (
    <LocaleProvider locale={locale} messages={messages}>
      <div className={`${syne.variable}`}>
        <AuthBootstrap />
        {children}
      </div>
    </LocaleProvider>
  );
}
