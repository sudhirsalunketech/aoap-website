import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        syne: ['var(--font-syne)'],
      },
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
        sans: ["Poppins", "system-ui", "sans-serif"],
        mono: ["Menlo", "Monaco", "monospace"],
        syne: ['var(--font-syne)'],
      },
    },
  },
  plugins: [],
};
export default config;
