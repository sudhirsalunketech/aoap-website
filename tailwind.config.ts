import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#1d4ed8", // blue-700
          foreground: "#ffffff", // text color on primary
        },
        secondary: {
          DEFAULT: "#9333ea", // purple-600
          foreground: "#ffffff",
        },
        text: {
          DEFAULT: "#171717", // neutral text
        },
      },
      borderRadius: {
        sm: "4px",
        md: "8px",
        lg: "16px",
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "system-ui", "sans-serif"],
        poppins: ["var(--font-poppins)", "system-ui", "sans-serif"],
        syne: ["var(--font-syne)", "sans-serif"],
        mono: ["Menlo", "Monaco", "monospace"],
      },
      fontSize: {
        base: "14px",
        h1: "46px",
        h2: "42px",
        h3: "24px",
        "card-title": "20px",
        cta: "16px",
        body: "14px",
      },
      lineHeight: {
        h1: "58px",
        h2: "52px",
        h3: "30px",
        "card-title": "24px",
        cta: "24px",
        body: "21px",
      },
    },
  },
  plugins: [],
};
export default config;
