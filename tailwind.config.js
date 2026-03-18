/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  safelist: ['bg-primary', 'bg-secondary', 'bg-accent', 'bg-lightAccent'],
  theme: {
    extend: {
      colors: {
         'primary': '#142D6F',
        'primary-100': '#CFDEF7',
        'primary-200': '#A1BEF0',
        'primary-300': '#6B8ED3',
        'primary-400': '#4060A8',
        'primary-500': '#142D6F',
        'primary-600': '#263D81',
        'grey': '#D8D8D8',
        'secondary': '#648bf0',
        'secondary-100':'#dbe4fc',
        'secondary-200':'#b0c7f8',
        'secondary-50':'#e6f1ff',
        'secondary-25':'#f0f7ff',
        'accent': '#a4bdff',
        'lightAccent': '#8484fe',
      },
    },
    screens: {
      '2xs':'375px',
      'xs': '430px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
    }
  },
  plugins: [],
}

