/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./App.tsx", "./components/**/*.{js,jsx,ts,tsx}", "./app/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#030014", // Example primary color
        secondary: "#151312", // Example secondary color
        light: {
          100: "#D6C6FF", // Example light color
          200: "#A8B5DB", // Example light color
          300: "#9CA4AB", // Example light color
        },
        dark: {
          100: "#1A1A1A", // Example dark color
          200: "#2C2C2C", // Example dark color
          300: "#3E3E3E", // Example dark color
        },
        accent: "#AB8BFF", // Example secondary color
      }
    },
  },
  plugins: [],
}