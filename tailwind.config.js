/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}', './app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        oswald: ['var(--font-oswald)', 'sans-serif'],
        roboto: ['var(--font-roboto-condensed)', 'sans-serif'],
      },
      colors: {
        theme: {
          DEFAULT: '#FF0000',
          dark: '#c20505',
        },
      },
    },
  },
  plugins: [],
}
