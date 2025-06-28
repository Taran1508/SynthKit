// tailwind.config.ts
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    // Whitelist specific classes:
    "./src/**/*.{html,js,jsx,ts,tsx}", // make sure it covers all paths
  ],
  corePlugins: {
    preflight: false,
  },
  safelist: [
    "bg-green-500",
    "bg-green-600",
    "bg-yellow-500",
    "bg-yellow-600",
    "text-white",
    "text-black",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter"],
      },
    },
  },
  plugins: [],
};
