/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors :{
        taupe : {
          300 : "oklch(86.8% 0.007 39.5)",
          500 : "oklch(54.7% 0.021 43.1)",
          700 :"oklch(36.7% 0.016 35.7)"
        }
      }
    },
  },
  plugins: [],
}

