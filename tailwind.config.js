/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    colors: {
      lightHover: "#fcf4ff",
      darkHover: "#2a004a",
      darkTheme: "#11001F",
      grey: "#f8f9faff",
      darkGrey: "#57595aff",
      black: "#070707ff",
      white: "#ffffff",
      darkModeHover: "#695B72",
    },
    fontFamily: {
      Outfit: ["Outfit", "sans-serif"],
      Ovo: ["Ovo", "serif"],
      Whisper: ["Whisper", "cursive"],
      Quicksand: ["Quicksand", "sans-serif"],
    },
    boxShadow: {
      darkShadow: "1px 1px 0px #2a004a",
      lightShadow: "1px 1px 0 #fcf4ff",
    },
    extend: {},
  },
  darkMode: "selector",
  plugins: [],
};
