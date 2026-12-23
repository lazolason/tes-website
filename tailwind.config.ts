import type { Config } from 'tailwindcss'
import typography from '@tailwindcss/typography'

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      fontSize: {
        // Tighter headline sizes
        'display': ['3rem', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '700' }],
        'headline': ['2.25rem', { lineHeight: '1.15', letterSpacing: '-0.02em', fontWeight: '700' }],
        'title': ['1.5rem', { lineHeight: '1.25', letterSpacing: '-0.01em', fontWeight: '600' }],
        'subtitle': ['1.125rem', { lineHeight: '1.4', letterSpacing: '-0.01em', fontWeight: '600' }],
        'body': ['0.9375rem', { lineHeight: '1.6' }],
        'caption': ['0.8125rem', { lineHeight: '1.5' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      },
      boxShadow: {
        sm: '0 1px 2px 0 rgba(15, 23, 42, 0.04)',
        DEFAULT: '0 1px 3px 0 rgba(15, 23, 42, 0.05), 0 1px 2px -1px rgba(15, 23, 42, 0.04)',
        md: '0 4px 10px -2px rgba(15, 23, 42, 0.05), 0 2px 4px -2px rgba(15, 23, 42, 0.03)',
        lg: '0 8px 20px -4px rgba(15, 23, 42, 0.06), 0 4px 8px -4px rgba(15, 23, 42, 0.03)',
        xl: '0 12px 28px -6px rgba(15, 23, 42, 0.07), 0 6px 12px -6px rgba(15, 23, 42, 0.03)',
        '2xl': '0 18px 40px -10px rgba(15, 23, 42, 0.08)',
      },
      colors: {
        // Darker emerald-600 so white text and small emerald labels meet WCAG AA.
        emerald: {
          600: '#047857',
        },
        brand: {
          50: '#f0fef4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#6CFF47',  // Mexel lime green
          600: '#5ce632',
          700: '#4bc925',
          800: '#3aa820',
          900: '#2F2F2F',  // Mexel charcoal gray
        },
        // Secondary accent for urgency, energy, and warnings
        secondary: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#f97316',  // Primary orange
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
        },
        mexel: {
          green: '#6CFF47',
          charcoal: '#2F2F2F',
          orange: '#f97316',  // Quick reference to secondary
        },
      },
    },
  },
  plugins: [typography],
}
export default config
