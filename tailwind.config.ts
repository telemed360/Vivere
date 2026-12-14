import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        /* Verde-esmeralda do "IVERE": cor principal, botões e seções escuras. */
        brand: {
          50: "#ECFBF5",
          100: "#D0F5E6",
          200: "#A3EACF",
          300: "#67D8B2",
          400: "#2BBE91",
          500: "#06A27A",
          600: "#048563",
          700: "#056A51",
          800: "#075442",
          900: "#084537",
          950: "#03271F",
        },
        /* Verde-floresta: seções escuras neutras. */
        navy: {
          50: "#F3F8F5",
          100: "#E2EDE7",
          200: "#C4D9CE",
          300: "#99BCAA",
          400: "#6A9883",
          500: "#4E7C67",
          600: "#3C6352",
          700: "#2E4E41",
          800: "#1F3A30",
          900: "#142A22",
          950: "#0A1914",
        },
        /* Verde-limão do coração e do "&": destaques secundários. */
        accent: {
          50: "#F6FBEA",
          100: "#EAF6CC",
          200: "#D6ED9D",
          300: "#BADF63",
          400: "#9FCD35",
          500: "#86B81E",
          600: "#6A9516",
          700: "#517215",
          800: "#425B16",
          900: "#384D17",
          950: "#1C2A07",
        },
        ink: {
          DEFAULT: "#0B2E24",
          soft: "#3B5449",
          muted: "#5E7168",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(11,46,36,.04), 0 8px 24px -12px rgba(11,46,36,.14)",
        card: "0 2px 4px rgba(11,46,36,.04), 0 18px 40px -20px rgba(11,46,36,.22)",
        lift: "0 8px 12px rgba(11,46,36,.05), 0 32px 60px -28px rgba(4,133,99,.32)",
        glow: "0 0 0 1px rgba(4,133,99,.18), 0 22px 60px -24px rgba(4,133,99,.45)",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.75rem",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        pulseRing: {
          "0%": { transform: "scale(.85)", opacity: "0.7" },
          "80%,100%": { transform: "scale(1.6)", opacity: "0" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        pulseRing: "pulseRing 2.6s cubic-bezier(.24,.8,.4,1) infinite",
        marquee: "marquee 38s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
