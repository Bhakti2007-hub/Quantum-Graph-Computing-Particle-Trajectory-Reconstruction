/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        toxic: {
          black: '#17101D',
          dark: '#21182A',
          deep: '#382044',
          elevated: '#30213A',
          violet: '#70418A',
          parrot: '#8ED13E',
          acid: '#E2EF52',
          text: '#F2EDF5',
          muted: '#B9A9BF',
          light: '#F5F1E9',
          border: '#4A3853',
          error: '#E47B73',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        instrument: '0 0 0 1px rgba(74, 56, 83, 0.7), 0 18px 40px -24px rgba(0, 0, 0, 0.85)',
        parrot: '0 0 22px -6px rgba(142, 209, 62, 0.45)',
        acid: '0 0 20px -6px rgba(226, 239, 82, 0.4)',
      },
      backgroundImage: {
        'instrument-grid':
          'linear-gradient(to right, rgba(112, 65, 138, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(112, 65, 138, 0.14) 1px, transparent 1px)',
      },
      backgroundSize: {
        'grid-sm': '32px 32px',
        'grid-md': '56px 56px',
      },
    },
  },
  plugins: [],
};
