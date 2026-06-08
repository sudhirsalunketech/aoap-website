import type { Metadata } from "next";
import { Playball, Poppins, Syne } from "next/font/google";
import GTMRouteChangeTracker from "@/components/analytics/GTMRouteChangeTracker";
import DeferredGoogleTagManager from "@/components/analytics/DeferredGoogleTagManager";
import { Suspense } from "react";
import Providers from "./providers";

/** Material Symbols: not exposed via `next/font/google`; self-hosted via Fontsource. */
import "@fontsource/material-symbols-outlined/400.css";

import "@/styles/scss/globals.scss";

const poppins = Poppins({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-poppins",
});

const syne = Syne({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-syne",
});

const playball = Playball({
  subsets: ["latin", "latin-ext"],
  weight: ["400"],
  display: "swap",
  variable: "--font-playball",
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
  const gtmId = "GTM-PNWWP56D";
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
        className={`${poppins.variable} ${syne.variable} ${playball.variable} font-sans antialiased`}
      >
        <Providers>
          <Suspense fallback={null}>
            <GTMRouteChangeTracker />
          </Suspense>
          {children}
        </Providers>
        <DeferredGoogleTagManager gtmId={gtmId} />
      </body>
    </html>
  );
}
