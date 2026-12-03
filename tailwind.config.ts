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
          midnight: '#070B14',
          navy: '#0E1626',
          deepgreen: '#1B2A44',
          energygreen: '#2EE59D',
          amber: '#FFC933',
          white: '#FFFFFF',
          coolgrey: '#9AA9C0',
        },
        solar: {
          bg: '#070B14',
          surface: '#0E1626',
          border: '#1B2A44',
          yellow: '#FFC933',
          green: '#2EE59D',
          heading: '#FFFFFF',
          body: '#9AA9C0',
        },
      },
    },
  },
  plugins: [],
};

export default config;
