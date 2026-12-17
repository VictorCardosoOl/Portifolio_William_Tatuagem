/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/hooks/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    screens: {
      'xs': '480px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
      '3xl': '1920px',
      '4xl': '2560px',
    },
    extend: {
      maxWidth: {
        '8xl': '88rem',
        '9xl': '96rem',
        'screen-3xl': '1920px',
        'screen-4xl': '2400px',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
      },
      fontSize: {
        'fluid-hero': 'clamp(3rem, 15vw, 12rem)',
        'fluid-h1': 'clamp(2.5rem, 8vw, 6rem)',
        'fluid-h2': 'clamp(2rem, 6vw, 4.5rem)',
        'fluid-h3': 'clamp(1.5rem, 4vw, 3rem)',
        'fluid-body': 'clamp(1rem, 1.5vw, 1.25rem)',
      },
      colors: {
        "paper-light": "#F4F3F0",
        "background-light": "#F4F3F0",
        "paper-warm": "#EAE8E2",
        "surface-card": "#FFFFFF",
        primary: "#0B0B0C",
        "ink-black": "#0B0B0C",
        "ink-dark": "#222226",
        "ink-medium": "#55555E",
        "ink-light": "rgba(11, 11, 12, 0.10)",
        "rose-weak": "#F9DCE6",
        "rose-soft": "#F0B6CA",
        "rose-stronger": "#DF86A7",
        "accent-clay": "#DF86A7",
        "accent-sepia": "#55555E",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "'Cormorant Garamond'", "serif"],
        sans: ["var(--font-inter)", "'Inter'", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      letterSpacing: {
        tighter: '-0.05em',
        tight: '-0.025em',
        normal: '0em',
        wide: '0.025em',
        wider: '0.05em',
        widest: '0.1em',
        'ultra': '0.25em',
        'mega': '0.35em',
      },
      borderRadius: {
        'arch': '20rem 20rem 0 0',
      }
    },
  },
  plugins: [],
}
