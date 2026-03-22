import { Dancing_Script } from "next/font/google";

/** Scoped to components that use `var(--font-dancing-script)` — not loaded on every route. */
export const dancingScript = Dancing_Script({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dancing-script",
  display: "swap",
});
