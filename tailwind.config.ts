import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FAF7F1",
        sand: "#F6F2EA",
        parchment: "#ECE6DA",
        line: "#ECE3D1",
        ink: "#1D1D1D",
        muted: "#6B6B6B",
        gold: {
          DEFAULT: "#C8901E",
          hover: "#A8730F",
          light: "#E0A93A",
          text: "#8A5F10",
          tint: "#FBF3E3",
          edge: "#F0DFBD"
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
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" }
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" }
        }
      },
      animation: {
        float: "float 3.6s ease-in-out infinite",
        marquee: "marquee 60s linear infinite",
        "fade-up": "fade-up .25s ease-out both"
      }
    }
  },
  plugins: []
};

export default config;
