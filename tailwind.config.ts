import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1rem', sm: '1.5rem', lg: '2rem', xl: '2.5rem' },
      screens: { sm: '640px', md: '768px', lg: '1024px', xl: '1180px', '2xl': '1320px' },
    },
    extend: {
      fontFamily: { sans: ['InterVariable', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'], display: ['Satoshi', 'InterVariable', 'ui-sans-serif', 'system-ui'] },
      colors: { background: 'hsl(var(--background))', foreground: 'hsl(var(--foreground))', muted: 'hsl(var(--muted))', 'muted-foreground': 'hsl(var(--muted-foreground))', border: 'hsl(var(--border))', primary: { DEFAULT: 'hsl(var(--primary))', foreground: 'hsl(var(--primary-foreground))' }, surface: { DEFAULT: 'hsl(var(--surface))', foreground: 'hsl(var(--surface-foreground))' } },
      borderRadius: { xl: '1rem', '2xl': '1.25rem', '3xl': '1.75rem' },
      boxShadow: { soft: '0 24px 80px -32px hsl(var(--foreground) / 0.25)' },
      backgroundImage: { 'grid-pattern': 'linear-gradient(to right, hsl(var(--border) / 0.45) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--border) / 0.45) 1px, transparent 1px)' },
    },
  },
  plugins: [],
};

export default config;
