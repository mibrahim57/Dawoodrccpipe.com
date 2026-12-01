import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Light "concrete grey" theme
        page: "#ECEBE8", // page background
        alt: "#F5F4F2", // alternate sections, tinted panels
        footer: "#E2E0DB",
        line: "#DAD8D3", // borders
        "line-soft": "#E6E4E0", // inner dividers
        ink: "#1D1D1D",
        // #666 rather than #6B6B6B: #6B6B6B is 4.47:1 on #ECEBE8 (below WCAG AA 4.5:1); #666 is 4.82:1.
        muted: "#666666",
        gold: {
          DEFAULT: "#C8901E",
          hover: "#A8730F",
          light: "#E0A93A",
          text: "#8A5F10",
          tint: "#F4EEE2",
          edge: "#E5D7B8"
        },
        whatsapp: {
          // Darker than brand #25D366 so white button text meets WCAG AA contrast.
          DEFAULT: "#15803D",
          hover: "#166534"
        }
      },
      fontFamily: {
        sans: ["var(--font-dm-sans)", "DM Sans", "system-ui", "sans-serif"],
        serif: ["var(--font-cormorant)", "Cormorant Garamond", "Georgia", "serif"]
      },
      maxWidth: {
        site: "1312px"
      },
      boxShadow: {
        card: "0 6px 20px rgba(0,0,0,.04)",
        float: "0 30px 70px rgba(60,40,10,.18)",
        panel: "0 30px 80px rgba(60,40,10,.25)"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" }
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" }
        },
        "wa-pulse": {
          "0%": { boxShadow: "0 0 0 0 rgba(37,211,102,.55)" },
          "100%": { boxShadow: "0 0 0 16px rgba(37,211,102,0)" }
        }
      },
      animation: {
        float: "float 3.6s ease-in-out infinite",
        "fade-in": "fade-in .3s ease-out both",
        "fade-in-fast": "fade-in .15s ease-out both",
        "wa-pulse": "wa-pulse 1.4s ease-out 1 both"
      }
    }
  },
  plugins: []
};

export default config;
