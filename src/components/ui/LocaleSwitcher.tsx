"use client";

import { usePathname, useRouter } from "@/i18n/navigation";
import { useSearchParams } from "next/navigation";
import { routing } from "@/i18n/routing";

export default function LocaleSwitcher() {
  const pathname = usePathname(); // locale-agnostic pathname (e.g. "/bookings")
  const router = useRouter();
  const searchParams = useSearchParams();

  function onChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const locale = e.target.value as (typeof routing.locales)[number];

    // Preserve current query params (filters) when switching locale
    const query = Object.fromEntries(searchParams.entries());

    router.replace({ pathname, query }, { locale }); // next-intl will prefix the locale
  }

  return (
    <select
      onChange={onChange}
      defaultValue={routing.defaultLocale}
      className="border rounded px-2 py-1"
    >
      {routing.locales.map((l) => (
        <option key={l} value={l}>
          {l.toUpperCase()}
        </option>
      ))}
    </select>
  );
}
