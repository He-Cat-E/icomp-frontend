import type { Config } from "tailwindcss"

/**
 * Tailwind CSS v4 Configuration
 * 
 * Note: Tailwind v4 uses CSS-first configuration via @theme directive in globals.css
 * This config file is primarily for content paths and plugins.
 * Theme customization is done in app/globals.css using @theme inline directive.
 */
const config: Config = {
  // Content paths - Tailwind will scan these files for class names
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
    "./hooks/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  // Dark mode configuration
  darkMode: "class",
  // Plugins
  plugins: [
    require("tailwindcss-animate"),
  ],
  // Theme extensions (complementary to CSS @theme directive)
  // Most theme customization is in globals.css, but we can add JS-only configs here
  theme: {
    extend: {
      // Font family - ClanWeb as primary font (webfonts)
      fontFamily: {
        sans: ['"ClanWeb"', '"ClanPro"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', 'sans-serif'],
        mono: ['"Geist Mono"', '"Consolas"', '"Monaco"', '"Courier New"', 'monospace'],
        // Web font variants
        web: ['"ClanWeb"', '"ClanPro"', 'sans-serif'],
        'web-pro': ['"ClanWebPro"', '"ClanPro"', 'sans-serif'],
        'sc-web': ['"ClanScWeb"', '"ClanPro"', 'sans-serif'],
        'sc-web-pro': ['"ClanScWebPro"', '"ClanPro"', 'sans-serif'],
        // Compressed variants
        comp: ['"ClanComp"', '"ClanPro"', 'sans-serif'],
        'comp-pro': ['"ClanCompPro"', '"ClanPro"', 'sans-serif'],
        'sc-comp': ['"ClanScComp"', '"ClanPro"', 'sans-serif'],
        'sc-comp-pro': ['"ClanScCompPro"', '"ClanPro"', 'sans-serif'],
      },
      // Custom color palette for Individual Computers website
      colors: {
        navy: {
          DEFAULT: "#042330", // Primary dark navy
          dark: "#2a3a4a", // Darker navy for hovers
          medium: "#354a5f", // Medium navy for cards
        },
        blue: {
          light: "#b5c5d3", // Light blue-gray background
          mid: "#a5b5c5", // Mid blue-gray secondary background
          muted: "#d0dae3", // Light muted blue-gray for inputs
          border: "#8a9ba8", // Border/accent blue-gray
          text: "#4a5a6a", // Muted text color
        },
      },
      maxWidth: {
        container: '1440px',
      },
      fontSize: {
        'display-xl': ['66px', { lineHeight: '74px', letterSpacing: '-0.5px', fontWeight: '400' }],
        // Display
        'display-lg': ['56px', { lineHeight: '66px', letterSpacing: '0px', fontWeight: '700' }],
        'display-large': ['59px', { lineHeight: '66px', letterSpacing: '0px', fontWeight: '400' }],
        'display-md': ['44px', { lineHeight: '110%', letterSpacing: '0px', fontWeight: '700' }],
        'display-medium': ['47px', { lineHeight: '54px', letterSpacing: '0px', fontWeight: '400' }],
        'display-small': ['38px', { lineHeight: '46px', letterSpacing: '0px', fontWeight: '400' }],
        // Headline
        'headline-large': ['34px', { lineHeight: '42px', letterSpacing: '0px', fontWeight: '400' }],
        'headline-medium': ['30px', { lineHeight: '38px', letterSpacing: '0px', fontWeight: '400' }],
        'headline-small': ['26px', { lineHeight: '34px', letterSpacing: '0px', fontWeight: '400' }],
        // Title
        'title-large': ['24px', { lineHeight: '30px', letterSpacing: '0px', fontWeight: '400' }],
        'title-md': ['22px', { lineHeight: '28px', letterSpacing: '0px', fontWeight: '500' }],
        'title-lg': ['18px', { lineHeight: '26px', letterSpacing: '0px', fontWeight: '600' }],
        'title-medium': ['18px', { lineHeight: '26px', letterSpacing: '0px', fontWeight: '500' }],
        'title-small': ['16px', { lineHeight: '22px', letterSpacing: '0px', fontWeight: '500' }],
        // Label
        'label-large': ['16px', { lineHeight: '22px', letterSpacing: '0px', fontWeight: '500' }],
        'label-medium': ['14px', { lineHeight: '18px', letterSpacing: '0px', fontWeight: '500' }],
        'label-small': ['13px', { lineHeight: '18px', letterSpacing: '0px', fontWeight: '500' }],
        // Body
        'body-lg': ['20px', { lineHeight: '28px', letterSpacing: '0px', fontWeight: '400' }],
        'body-large': ['18px', { lineHeight: '26px', letterSpacing: '0px', fontWeight: '400' }],
        'body-medium': ['16px', { lineHeight: '22px', letterSpacing: '0px', fontWeight: '400' }],
        'body-small': ['14px', { lineHeight: '18px', letterSpacing: '0px', fontWeight: '400' }],
      },
      // Keyframes for animations
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      // Animations
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
}

export default config

