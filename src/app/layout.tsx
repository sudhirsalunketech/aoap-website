import type { Metadata } from "next";
import localFont from "next/font/local";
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

const syne = localFont({
  src: [
    {
      path: "../../public/fonts/syne-regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/syne-medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/syne-semiBold.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-syne",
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
  // Note: lang attribute will be set dynamically by the locale layout
  // Using suppressHydrationWarning to allow client-side updates
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
          integrity="sha512-iecdLmaskl7CVkqkXNQ/ZH/XLlvWZOJyj7Yy7tcenmpD1ypASozpmT/E0iPtmFIB46ZmdtAc9eNBvH0H/ZpiBw=="
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
          rel="stylesheet"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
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
