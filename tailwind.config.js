/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Updated color theme based on logo
        primary: '#2C2C54',
        secondary: '#6A0DAD',
        accent: '#8B5CF6',
        lightAccent: '#A78BFA',
        lightBg: '#F7F8FC',
        midnight: '#1a1a2e',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      fontSize: {
        // Custom font sizes for responsive typography
        'hero-h1': ['56px', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        'hero-h1-tablet': ['48px', { lineHeight: '1.2', letterSpacing: '-0.015em' }],
        'hero-h1-mobile': ['36px', { lineHeight: '1.25', letterSpacing: '-0.01em' }],

        'section-h2': ['42px', { lineHeight: '1.25', letterSpacing: '-0.015em' }],
        'section-h2-tablet': ['36px', { lineHeight: '1.3', letterSpacing: '-0.01em' }],
        'section-h2-mobile': ['30px', { lineHeight: '1.35', letterSpacing: '-0.005em' }],

        'sub-h3': ['28px', { lineHeight: '1.35', letterSpacing: '-0.01em' }],
        'sub-h3-tablet': ['24px', { lineHeight: '1.4', letterSpacing: '-0.005em' }],
        'sub-h3-mobile': ['22px', { lineHeight: '1.45', letterSpacing: '0em' }],

        'card-h4': ['22px', { lineHeight: '1.45', letterSpacing: '0em' }],
        'card-h4-tablet': ['20px', { lineHeight: '1.5', letterSpacing: '0em' }],
        'card-h4-mobile': ['20px', { lineHeight: '1.5', letterSpacing: '0em' }],

        'body': ['16px', { lineHeight: '1.75', letterSpacing: '0em' }],
        'body-mobile': ['15px', { lineHeight: '1.7', letterSpacing: '0em' }],

        'nav': ['15px', { lineHeight: '1.5', letterSpacing: '0em' }],
        'nav-mobile': ['14px', { lineHeight: '1.5', letterSpacing: '0em' }],

        'button': ['15px', { lineHeight: '1.5', letterSpacing: '0em' }],

        'small-desc': ['14px', { lineHeight: '1.7', letterSpacing: '0em' }],

        'footer': ['14px', { lineHeight: '1.7', letterSpacing: '0em' }],

        'label': ['13px', { lineHeight: '1.5', letterSpacing: '0em' }],
      },
      spacing: {
        'section-desktop': '100px',
        'section-mobile': '64px',
        'card-gap-desktop': '30px',
        'card-gap-mobile': '20px',
      },
    },
  },
  plugins: [],
}
