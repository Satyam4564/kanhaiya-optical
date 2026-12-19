import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#091929',
          900: '#102A43',
          800: '#1B3B5C',
          700: '#274E75',
        },
        optical: {
          700: '#1D4ED8',
          600: '#2563EB',
          500: '#3B82F6',
          100: '#DBEAFE',
          50: '#EFF6FF',
        },
        gold: {
          600: '#B88D38',
          500: '#D4A853',
          400: '#E0BC75',
          100: '#FBF5E8',
        },
        charcoal: {
          900: '#1E293B',
          700: '#334155',
          600: '#475569',
          500: '#64748B',
        },
        surface: {
          50: '#FFFFFF',
          100: '#F8FAFC',
          200: '#F1F5F9',
          300: '#E2E8F0',
        },
        // Semantic aliases mapped to the new design system
        ivory: {
          50: '#FFFFFF',
          100: '#F8FAFC',
          200: '#F1F5F9',
          300: '#E2E8F0',
          400: '#CBD5E1',
        },
        obsidian: {
          950: '#091929',
          900: '#102A43',
          800: '#1E293B',
          700: '#334155',
          600: '#475569',
          500: '#64748B',
        },
        emerald: {
          950: '#091929',
          900: '#102A43',
          800: '#1D4ED8',
          700: '#2563EB',
          600: '#3B82F6',
          100: '#DBEAFE',
          50: '#EFF6FF',
        },
        champagne: {
          600: '#B88D38',
          500: '#D4A853',
          400: '#E0BC75',
          200: '#F3E5C3',
          100: '#FBF5E8',
        },
      },
      fontFamily: {
        serif: ['"Manrope"', '"Inter"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        soft: '0 8px 30px -10px rgba(16, 42, 67, 0.08)',
        card: '0 2px 12px -2px rgba(16, 42, 67, 0.05)',
        elevated: '0 20px 50px -15px rgba(16, 42, 67, 0.14)',
      },
    },
  },
  plugins: [],
};

export default config;
