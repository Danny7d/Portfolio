import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FFF1D0", // sunny base, bright but not white
        ink: "#12302F", // deep teal-black for text
        coral: "#FF6B4A",
      },
    },
  },
  plugins: [],
};
export default config;
