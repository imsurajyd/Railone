/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",

  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],

  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1.5rem",
        lg: "2rem",
        xl: "3rem",
      },
    },

    extend: {
      colors: {
        primary: "#00DCD9",
        secondary: "#07BBE8",
        accent: "#0ECA96",

        light: {
          bg: "#FFFFFF",
          surface: "#F6F6F6",
          text: "#111827",
          muted: "#6B7280",
          border: "#E5E7EB",
        },

        dark: {
          bg: "#1591DC",
          surface: "#111827",
          text: "#F9FAFB",
          muted: "#9CA3AF",
          border: "#1F2937",
        },
      },

      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },

      spacing: {
        section: "120px",
      },

      borderRadius: {
        card: "32px",
      },

      screens: {
        xs: "480px",
        laptop: "1440px",
      },

      boxShadow: {
        card: "0 10px 30px rgba(0,0,0,0.08)",
      },

      backgroundImage: {
        primaryGradient:
          "linear-gradient(90deg,#07BBE8 0%,#00DCD9 50%,#0ECA96 100%)",
      },

      animation: {
        float: "float 4s ease-in-out infinite",
      },

      keyframes: {
        float: {
          "0%,100%": {
            transform: "translateY(0px)",
          },
          "50%": {
            transform: "translateY(-10px)",
          },
        },
      },
    },
  },

  plugins: [],
};
