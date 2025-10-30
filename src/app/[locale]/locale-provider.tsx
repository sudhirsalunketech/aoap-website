"use client";

import { NextIntlClientProvider } from "next-intl";

export default function LocaleProvider({
  locale,
  messages,
  children,
}: {
  locale: string;
  messages: Record<string, string>;
  children: React.ReactNode;
}) {
  return (
    <NextIntlClientProvider 
      locale={locale} 
      messages={messages}
      timeZone="America/New_York"
    >
      {children}
    </NextIntlClientProvider>
  );
}
