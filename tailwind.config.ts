import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#FCEEEA',
          100: '#F6D5CD',
          400: '#E64A3D',
          500: '#DA251C',
          600: '#B11C14',
          700: '#8F1812',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          2: '#F5F4F1',
        },
        border: {
          DEFAULT: '#E7E5E0',
          strong: '#D6D3CC',
        },
        ink: {
          DEFAULT: '#0A0A0A',
          2: '#525252',
          3: '#A3A3A3',
          mute: '#C4C4C4',
        },
        bg: '#FAFAF8',
        success: '#16A34A',
        error: '#DC2626',
        warning: '#F59E0B',
        info: '#2563EB',
      },
      fontFamily: {
        sans: [
          '"Inter"',
          '"PingFang SC"',
          '"HarmonyOS Sans SC"',
          '"Source Han Sans CN"',
          'system-ui',
          '-apple-system',
          'sans-serif',
        ],
        display: [
          '"Space Grotesk"',
          '"Inter"',
          'system-ui',
          '-apple-system',
          'sans-serif',
        ],
        mono: [
          '"JetBrains Mono"',
          '"Space Grotesk"',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'monospace',
        ],
      },
      letterSpacing: {
        tightest: '-0.04em',
        tighter: '-0.02em',
        tight: '-0.01em',
        wide2: '0.08em',
        wider2: '0.12em',
        widest2: '0.16em',
        widest3: '0.18em',
      },
      fontSize: {
        'display-mega': ['12rem', { lineHeight: '0.9', letterSpacing: '-0.04em' }],
        display: ['8rem', { lineHeight: '0.95', letterSpacing: '-0.04em' }],
        'h1': ['4.5rem', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'h2': ['3rem', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'h3': ['2rem', { lineHeight: '1.1', letterSpacing: '-0.01em' }],
        'h4': ['1.5rem', { lineHeight: '1.2' }],
      },
      borderRadius: {
        sm: '6px',
        DEFAULT: '10px',
        lg: '16px',
        xl: '24px',
        '2xl': '32px',
      },
      boxShadow: {
        xs: '0 1px 2px rgba(15,15,15,0.04)',
        sm: '0 2px 8px rgba(15,15,15,0.05), 0 1px 2px rgba(15,15,15,0.04)',
        md: '0 8px 24px rgba(15,15,15,0.06), 0 2px 4px rgba(15,15,15,0.04)',
        lg: '0 24px 48px rgba(15,15,15,0.10)',
        brand: '0 10px 24px rgba(218,37,28,0.25)',
      },
      transitionTimingFunction: {
        'ease-out-soft': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'ease-default': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      maxWidth: {
        container: '1200px',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'check-draw': {
          '0%': { strokeDashoffset: '40' },
          '100%': { strokeDashoffset: '0' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
      },
      animation: {
        'fade-up': 'fade-up 360ms cubic-bezier(0.16, 1, 0.3, 1) both',
        'check-draw': 'check-draw 360ms cubic-bezier(0.16, 1, 0.3, 1) both',
        'pulse-soft': 'pulse-soft 1.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
