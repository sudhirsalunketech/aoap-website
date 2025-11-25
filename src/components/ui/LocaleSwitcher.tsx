"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { useSearchParams } from "next/navigation";
import { routing } from "@/i18n/routing";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import ChevronDown from "@/components/icons/ChevronDown";

const localeKeys: Record<string, string> = {
  en: "english",
  es: "spanish",
};

export default function LocaleSwitcher() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const locale = useLocale();
  const t = useTranslations("LocaleSwitcher");

  const handleLocaleChange = (newLocale: string) => {
    // Don't do anything if selecting the same locale
    if (newLocale === locale) return;

    // Preserve query params when switching locale
    const queryString = searchParams.toString();
    const pathWithQuery = queryString
      ? `${pathname}?${queryString}`
      : pathname;
    
    // Use full page navigation for locale changes
    // This ensures all components re-render with the new locale
    // pathname from usePathname() is locale-agnostic (e.g., "/listings")
    const newUrl = `/${newLocale}${pathWithQuery}`;
    
    // Force a hard navigation with cache bypass
    window.location.replace(newUrl);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <span className="flex items-center gap-2 cursor-pointer">
          <span className="header-action-text">{locale.toUpperCase()}</span>
          <ChevronDown width={14} height={14} />
        </span>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>{t("languages")}</DropdownMenuLabel>
        {routing.locales.map((loc) => (
          <DropdownMenuCheckboxItem
            key={loc}
            checked={locale === loc}
            onCheckedChange={() => handleLocaleChange(loc)}
          >
            {t(localeKeys[loc] || loc)}
          </DropdownMenuCheckboxItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
