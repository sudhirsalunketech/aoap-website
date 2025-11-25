"use client";

import { useLocale } from "next-intl";
import { useEffect } from "react";

/**
 * Client component to set the lang attribute on the html element
 * This is needed because the html tag is in the root layout which can't access locale params
 */
export default function LangAttributeSetter() {
  const locale = useLocale();

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = locale;
    }
  }, [locale]);

  return null;
}

