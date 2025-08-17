import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./client/index.html", "./client/src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      colors: {
        // Club O Brand Colors
        'club-o': {
          bg: 'var(--club-o-bg)',
          purple: 'var(--club-o-purple)',
          orange: 'var(--club-o-orange)',
        },
        // Service Family Colors
        supermarket: {
          primary: 'var(--supermarket-primary)',
          accent: 'var(--supermarket-accent)',
          highlight: 'var(--supermarket-highlight)',
        },
        fastfood: {
          primary: 'var(--fastfood-primary)',
          accent: 'var(--fastfood-accent)',
          bg: 'var(--fastfood-bg)',
        },
        restaurant: {
          primary: 'var(--restaurant-primary)',
          accent: 'var(--restaurant-accent)',
          bg: 'var(--restaurant-bg)',
        },
        hotel: {
          primary: 'var(--hotel-primary)',
          accent: 'var(--hotel-accent)',
          bg: 'var(--hotel-bg)',
        },
        night: {
          primary: 'var(--night-primary)',
          accent: 'var(--night-accent)',
          highlight: 'var(--night-highlight)',
        },
        events: {
          primary: 'var(--events-primary)',
          accent: 'var(--events-accent)',
          highlight: 'var(--events-highlight)',
        },
        construction: {
          primary: 'var(--construction-primary)',
          accent: 'var(--construction-accent)',
          highlight: 'var(--construction-highlight)',
        },
        auto: {
          primary: 'var(--auto-primary)',
          accent: 'var(--auto-accent)',
          highlight: 'var(--auto-highlight)',
        },
        'fashion-luxury': {
          primary: 'var(--fashion-luxury-primary)',
          accent: 'var(--fashion-luxury-accent)',
          highlight: 'var(--fashion-luxury-highlight)',
        },
        'fashion-street': {
          primary: 'var(--fashion-street-primary)',
          accent: 'var(--fashion-street-accent)',
          highlight: 'var(--fashion-street-highlight)',
        },
        beauty: {
          primary: 'var(--beauty-primary)',
          accent: 'var(--beauty-accent)',
          highlight: 'var(--beauty-highlight)',
        },
        // Base System Colors
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
        },
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        chart: {
          "1": "var(--chart-1)",
          "2": "var(--chart-2)",
          "3": "var(--chart-3)",
          "4": "var(--chart-4)",
          "5": "var(--chart-5)",
        },
        sidebar: {
          DEFAULT: "var(--sidebar-background)",
          foreground: "var(--sidebar-foreground)",
          primary: "var(--sidebar-primary)",
          "primary-foreground": "var(--sidebar-primary-foreground)",
          accent: "var(--sidebar-accent)",
          "accent-foreground": "var(--sidebar-accent-foreground)",
          border: "var(--sidebar-border)",
          ring: "var(--sidebar-ring)",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        serif: ["var(--font-serif)"],
        mono: ["var(--font-mono)"],
        manrope: ['Manrope', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
} satisfies Config;
