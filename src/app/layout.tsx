import type { Metadata } from "next";
import localFont from "next/font/local";
import { GoogleTagManager } from "@next/third-parties/google";
import GTMRouteChangeTracker from "@/components/analytics/GTMRouteChangeTracker";
import { Suspense } from "react";
import Providers from "./providers";

import "@/styles/scss/globals.scss";

/** Alphabetical `icon_names` is required by the Google Fonts API. Re-sort when adding icons. */
const MATERIAL_SYMBOLS_ICON_NAMES =
  "add,arrow_forward,article_person,calendar_month,check_circle,chevron_forward,chevron_left,chevron_right,close,contact_support,edit,expand_more,group,groups_2,lightbulb_2,logout,person,phone_in_talk,radio_button_unchecked,receipt_long,schedule,upload,visibility,visibility_off";

const MATERIAL_SYMBOLS_STYLESHEET_HREF = `https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&display=swap&icon_names=${MATERIAL_SYMBOLS_ICON_NAMES}`;

const poppins = localFont({
  src: [
    {
      path: "../../public/fonts/poppins-regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/poppins-medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/poppins-semibold.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-poppins",
  display: "swap",
});

// Single latin variable file (400–800): fewer requests than three static cuts, matches Google Syne latin.
const syne = localFont({
  src: "../../public/fonts/syne-latin-variable.woff2",
  variable: "--font-syne",
  display: "swap",
  weight: "400 800",
});

export const metadata: Metadata = {
  title: "AOAP",
  description: "America's outdoor adventure park",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const s3BaseUrl = process.env.NEXT_PUBLIC_S3_BASE_URL;
  const s3Origin =
    s3BaseUrl && /^https?:\/\//.test(s3BaseUrl)
      ? new URL(s3BaseUrl).origin
      : null;

  // Note: lang attribute will be set dynamically by the locale layout
  // Using suppressHydrationWarning to allow client-side updates
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link rel="stylesheet" href={MATERIAL_SYMBOLS_STYLESHEET_HREF} />
        {s3Origin ? (
          <>
            <link rel="preconnect" href={s3Origin} crossOrigin="" />
            <link rel="dns-prefetch" href={s3Origin} />
          </>
        ) : null}
      </head>
      <body
        className={`${poppins.variable} ${syne.variable} font-sans antialiased`}
      >
        <Providers>
          <Suspense fallback={null}>
            <GTMRouteChangeTracker />
          </Suspense>
          {children}
        </Providers>
        <GoogleTagManager gtmId="GTM-PNWWP56D" />
      </body>
    </html>
  );
}
