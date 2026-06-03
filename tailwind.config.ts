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
        // Design Tokens - Colors (from Figma)
        "brand-orange": "#f5a039",
        "brand-black": "#494745",
        "accent-2": "#8c6b57",
        "accent-green": "#2d4937",
        "light-orange-100": "#fff5ea",
        "accent-dark": "#585c60",
        "brand-orange-200": "#e48109",
        "light-orange-200": "#ffebd2",
        "surface-bg-1": "#fefff6",
        "pale-gray": "#e2e2e2",
        // Additional colors from Figma palette
        "dark-gray-1": "#5d5d5d",
        "light-gray-70": "#ebebeb",
        "medium-gray": "#848484",
        "light-gray": "#b6b6b6",
        "teal-green": "#60a388",
        "very-light-gray-1": "#e4e4e4",
        "very-light-gray": "#eeeeee",
        "warm-creamy-white": "#FFF6EF",
        "off-white": "#f0f0f0",
        "light-peach": "#ffebd2",
        "very-light-peach": "#ffedd9",
        // Experience detail colors
        "gold-icon": "#b7aa37",
        "warm-tan": "#eccebb",
        "divider-gray": "#e3e3e3",
        // Text and border colors
        "text-dark": "#3a3a3a",
        "spanish-gray": "#777777",
        "$dim-gray": "#666",
        "neutral-333": "#333",
        "link-blue": "#0066cc",
        "border-soft": "#e2e2e2",
        "focus-blue": "#8fa7ff",
        "placeholder-gray": "#9aa3b2",
        "border-light": "#e7e6e2",
        "border-light-blue": "#d2d8e4",
        // Card gradient colors
        "gradient-cream": "#f6e6d0",
        "gradient-cream-light": "#fff7f1",
        "gradient-mint": "#f0f7e8",
        "gradient-cream-hover": "#edd9c0",
        "gradient-beige-hover": "#f5eae2",
        "gradient-mint-hover": "#e4ecdb",
        "surface-primary": "#fefff6",
        "dark-blue": "#6366f1",
        "blue-soft": "#e6f2ff",
        "success-dark": " #28c76f",
        "success-soft": "#28c76f1a",
        "alert-dark": " #dc3545",
        // Legacy colors (keeping for backward compatibility)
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
        card: "16px",
      },

      fontFamily: {
        sans: ["var(--font-poppins)", "system-ui", "sans-serif"],
        poppins: ["var(--font-poppins)", "system-ui", "sans-serif"],
        syne: ["var(--font-syne)", "sans-serif"],
        mono: ["Menlo", "Monaco", "monospace"],
      },
      fontSize: {
        "2xs": "10px",
        base: "14px",
        "body-15": "15px",
        h1: "46px",
        h2: "42px",
        h3: "24px",
        "card-title": "20px",
        cta: "16px",
        body: "14px",
        "1.125": "1.125rem", // 18px
      },
      lineHeight: {
        h1: "58px",
        h2: "52px",
        h3: "30px",
        "card-title": "24px",
        cta: "24px",
        body: "21px",
      },
      letterSpacing: {
        "tight-005": "0.005em",
      },
      keyframes: {
        "arrow-slide": {
          "0%": { transform: "translateX(0)" },
          "50%": { transform: "translateX(30px)", opacity: "0" },
          "51%": { transform: "translateX(-30px)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" },
        },
      },
      animation: {
        "arrow-slide": "arrow-slide 0.6s ease-in-out forwards",
      },
    },
  },
  plugins: [],
};
export default config;
