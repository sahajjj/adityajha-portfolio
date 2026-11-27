import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          50: "#FCFBF8",
          100: "#F7F4EE",
          200: "#EFECE4",
          300: "#E2DDD3",
          DEFAULT: "#F7F4EE",
        },
        ink: {
          950: "#0D0D0D",
          900: "#141414",
          800: "#22211F",
          700: "#363430",
          600: "#54514B",
          500: "#757169",
          400: "#99948B",
          DEFAULT: "#141414",
        },
        clay: {
          DEFAULT: "#B85D3B",
          dark: "#9E4929",
          light: "#D48263",
        },
        olive: {
          DEFAULT: "#56634E",
          dark: "#3F4A39",
          light: "#78876F",
        },
        sand: {
          DEFAULT: "#D9CFB8",
          light: "#EAE3D2",
          dark: "#B8AC91",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        script: ["var(--font-script)", "cursive"],
      },
      animation: {
        "float-slow": "float 6s ease-in-out infinite",
        "pulse-subtle": "pulseSubtle 3s ease-in-out infinite",
        "marquee": "marquee 35s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        pulseSubtle: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.4" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;