import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "warm-white": "#FAF6F0",
        cream: "#F1E7D6",
        linen: "#E8DCC6",
        sand: "#DCCBA8",
        wood: "#8B6B47",
        chocolate: "#33231A",
        espresso: "#241812",
        burgundy: "#5C1A24",
        copper: "#B8703F",
      },
      fontFamily: {
        display: ["var(--font-bebas)", "sans-serif"],
        body: ["var(--font-manrope)", "sans-serif"],
      },
      fontSize: {
        "hero": ["clamp(2.56rem, 7.2vw, 7.6rem)", { lineHeight: "0.96", letterSpacing: "0.01em" }],
        "display-1": ["clamp(2.6rem, 6vw, 6rem)", { lineHeight: "0.98", letterSpacing: "0.005em" }],
        "display-2": ["clamp(2rem, 4.4vw, 3.6rem)", { lineHeight: "1.02", letterSpacing: "0.005em" }],
      },
      maxWidth: {
        container: "1400px",
      },
      transitionTimingFunction: {
        signature: "cubic-bezier(.16,.8,.24,1)",
        "silk": "cubic-bezier(.22,1,.36,1)",
      },
      keyframes: {
        scrollmove: {
          "0%": { top: "-46px" },
          "100%": { top: "100%" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        scrollmove: "scrollmove 2.2s cubic-bezier(.16,.8,.24,1) infinite",
        marquee: "marquee 32s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
