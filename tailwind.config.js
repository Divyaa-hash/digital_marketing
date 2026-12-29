/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Colors extracted from BalaNex logo
        primary: '#6B21A8', // Deep purple from logo
        secondary: '#7C3AED', // Indigo-purple
        accent: '#8B5CF6', // Light purple
        lightAccent: '#A78BFA', // Light lavender
        brandPurple: '#9333EA', // Brand purple
        white: '#FFFFFF',
        dark: '#1E1B4B', // Dark indigo
        surface: '#F5F3FF', // Light purple tint
        card: '#FFFFFF',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Poppins', 'sans-serif'],
      },
      fontSize: {
        // Custom font sizes for responsive typography
        'hero-h1': ['42px', { lineHeight: '1.2', letterSpacing: '-0.015em' }],
        'hero-h1-tablet': ['36px', { lineHeight: '1.25', letterSpacing: '-0.01em' }],
        'hero-h1-mobile': ['28px', { lineHeight: '1.3', letterSpacing: '-0.005em' }],

        'section-h2': ['36px', { lineHeight: '1.3', letterSpacing: '-0.01em' }],
        'section-h2-tablet': ['30px', { lineHeight: '1.35', letterSpacing: '-0.005em' }],
        'section-h2-mobile': ['26px', { lineHeight: '1.4', letterSpacing: '0em' }],

        'sub-h3': ['24px', { lineHeight: '1.4', letterSpacing: '-0.005em' }],
        'sub-h3-tablet': ['22px', { lineHeight: '1.45', letterSpacing: '0em' }],
        'sub-h3-mobile': ['20px', { lineHeight: '1.5', letterSpacing: '0em' }],

        'card-h4': ['20px', { lineHeight: '1.5', letterSpacing: '0em' }],
        'card-h4-tablet': ['18px', { lineHeight: '1.5', letterSpacing: '0em' }],
        'card-h4-mobile': ['18px', { lineHeight: '1.5', letterSpacing: '0em' }],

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
        'section-desktop': '72px',
        'section-mobile': '40px',
        'card-gap-desktop': '24px',
        'card-gap-mobile': '16px',
      },
    },
  },
  plugins: [],
}
