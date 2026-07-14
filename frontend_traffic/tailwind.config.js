/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        void: "#1A0E0E",
        panel: "#241412",
        panelraised: "#2E1917",
        gridline: "#3D211D",
        hairline: "#472621",
        accent: "#D9A066",
        signal: "#8A9A5B",
        critical: "#C1503F",
        caution: "#D6A94F",
        ink: "#F3E4D0",
        muted: "#B89C87",
        faint: "#6E5147",
      },
      fontFamily: {
        display: ["Playfair Display", "serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      boxShadow: {
        console: "inset 0 0 0 1px #472621",
        glow: "0 0 18px rgba(217,160,102,0.30)",
        glowcaution: "0 0 14px rgba(214,169,79,0.3)",
        glowgreen: "0 0 14px rgba(138,154,91,0.3)",
        glowred: "0 0 14px rgba(193,80,63,0.32)",
        luxe: "0 8px 30px rgba(0,0,0,0.5)",
      },
      keyframes: {
        sweep: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        blip: {
          "0%, 100%": { opacity: 0.4 },
          "50%": { opacity: 1 },
        },
        scan: {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "0 40px" },
        },
      },
      animation: {
        sweep: "sweep 4s linear infinite",
        blip: "blip 2.4s ease-in-out infinite",
        scan: "scan 3s linear infinite",
      },
    },
  },
  plugins: [],
};
