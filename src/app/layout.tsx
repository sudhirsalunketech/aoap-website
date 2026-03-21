import type { Metadata } from "next";
import localFont from "next/font/local";
import { Dancing_Script } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import GTMRouteChangeTracker from "@/components/analytics/GTMRouteChangeTracker";
import { Suspense } from "react";
import Providers from "./providers";

import "@/styles/scss/globals.scss";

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

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dancing-script",
  display: "swap",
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
        {s3Origin ? (
          <>
            <link rel="preconnect" href={s3Origin} crossOrigin="" />
            <link rel="dns-prefetch" href={s3Origin} />
          </>
        ) : null}
      </head>
      <body
        className={`${poppins.variable} ${syne.variable} ${dancingScript.variable} font-sans antialiased`}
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
