import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        helios: {
          midnight: '#061521',     /* Midnight - Base Background */
          navy: '#0B1F33',         /* Navy - Card Surface */
          deepgreen: '#145A46',    /* Deep Green - High Contrast Accent */
          energygreen: '#1E7A5A',  /* Energy Green - Secondary Accent / Badges */
          amber: '#F2B84B',        /* Solar Amber - Primary Accent */
          white: '#F8FAF8',        /* White - Primary Text */
          coolgrey: '#AAB8B2',     /* Cool Grey - Muted Text & Borders */
        },
      },
      boxShadow: {
        'amber-glow': '0 0 30px rgba(242, 184, 75, 0.3)',
        'green-glow': '0 0 30px rgba(30, 122, 90, 0.3)',
      },
    },
  },
  plugins: [],
};

export default config;