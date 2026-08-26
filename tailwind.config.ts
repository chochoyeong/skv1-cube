import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', "sans-serif"],
        body: ['"Manrope"', "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      colors: {
        ink: "#12141A",
        surface: "#1B1E27",
        card: "#20242E",
        line: "#2C303B",
        signal: "#FF4B3E",
        teal: "#4FD1C5",
        bone: "#F5F3EE",
        muted: "#8B8F99",
      },
      borderRadius: {
        cube: "18px",
      },
    },
  },
  plugins: [],
};
export default config;
