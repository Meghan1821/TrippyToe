/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink:   '#0d2f42',                                            // text
        muted: '#4b6472',                                            // secondary text
        line:  { DEFAULT: '#d3dfe4', strong: '#b9c9d0' },            // dividers, field borders
        sea:   { DEFAULT: '#0d3b52', dark: '#092c3e', line: '#3c6a80', pale: '#d3e2e9' },
        ember: { DEFAULT: '#c4431a', dark: '#a83613' },              // the one accent: main actions
        blush: '#fbeae2',                                            // ticket stubs
        apricot: '#f7b48f',                                          // accent on dark blue
      },
      fontFamily: {
        display: ['"Libre Caslon Display"', 'Georgia', 'serif'],     // 28px and up only, it is thin
        heading: ['Manrope', 'system-ui', 'sans-serif'],
        body:    ['Manrope', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        ticket: '0 24px 60px rgba(9, 40, 58, 0.22)',
      },
    },
  },
  plugins: [],
}
