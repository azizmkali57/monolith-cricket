/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./src/app/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
    "./src/sections/**/*.{js,jsx}",
  ],

  fontFamily: {
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
        editorial: ["var(--font-editorial)", "serif"],
        heading: ["var(--font-heading)", "sans-serif"],
      },

  theme: {
    extend: {
      colors: {
        monolith: {
          cream: "#F7F5EF",
          surface: "#FFFFFF",
          "surface-soft": "#F1EFE8",
          green: "#315C35",
          deep: "#1F4024",
          "green-soft": "#E8EEE4",
          gold: "#B3945A",
          text: "#171916",
          muted: "#656860",
          faint: "#8A8C85",
          border: "#DDDCD4",
          "border-light": "#E9E7DF",
          live: "#C84A42",
        },
      },

      fontFamily: {
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
        editorial: ["var(--font-editorial)", "serif"],
      },

      boxShadow: {
        soft: "0 8px 30px rgba(23, 25, 22, 0.06)",
        lift: "0 16px 40px rgba(23, 25, 22, 0.10)",
      },

      borderRadius: {
        sm: "4px",
        md: "8px",
        lg: "12px",
        xl: "16px",
      },

      maxWidth: {
        site: "1440px",
      },

      spacing: {
        18: "72px",
        30: "120px",
      },

      keyframes: {
        pulseLive: {
          "0%, 100%": { opacity: 1 },
          "50%": { opacity: 0.35 },
        },
      },
      animation: {
        pulseLive: "pulseLive 1.8s ease-in-out infinite",
      },
    },
  },

  plugins: [],
};

export default config;