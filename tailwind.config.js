/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      animation: {
        "doodle-float-1": "doodle-float-1 5s ease-in-out infinite",
        "doodle-float-2": "doodle-float-2 6s ease-in-out infinite 0.8s",
        "doodle-float-3": "doodle-float-3 5.5s ease-in-out infinite 1.6s",
      },
    },
  },
  plugins: [],
};

