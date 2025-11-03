/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./context/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // Light theme colors
        background: 'rgb(252, 252, 252)',
        foreground: 'rgb(23, 23, 23)',
        card: 'rgb(252, 252, 252)',
        'card-foreground': 'rgb(23, 23, 23)',
        popover: 'rgb(252, 252, 252)',
        'popover-foreground': 'rgb(82, 82, 82)',
        primary: 'rgb(79, 70, 229)',
        'primary-foreground': 'rgb(255, 255, 255)',
        secondary: 'rgb(253, 253, 253)',
        'secondary-foreground': 'rgb(23, 23, 23)',
        muted: 'rgb(237, 237, 237)',
        'muted-foreground': 'rgb(32, 32, 32)',
        accent: 'rgb(237, 237, 237)',
        'accent-foreground': 'rgb(32, 32, 32)',
        destructive: 'rgb(202, 50, 20)',
        'destructive-foreground': 'rgb(255, 252, 252)',
        border: 'rgb(223, 223, 223)',
        input: 'rgb(246, 246, 246)',
        ring: 'rgb(114, 227, 173)',
        
        // Legacy compatibility
        surface: 'rgb(252, 252, 252)',
        text: 'rgb(23, 23, 23)',
        'text-secondary': 'rgb(107, 114, 128)',
        'text-light': 'rgb(156, 163, 175)',
        'border-light': 'rgb(243, 244, 246)',
        error: 'rgb(202, 50, 20)',
        success: 'rgb(16, 185, 129)',
        warning: 'rgb(245, 158, 11)',
        
        // Chart colors
        chart1: 'rgb(114, 227, 173)',
        chart2: 'rgb(59, 130, 246)',
        chart3: 'rgb(139, 92, 246)',
        chart4: 'rgb(245, 158, 11)',
        chart5: 'rgb(16, 185, 129)',
      },
      fontFamily: {
        sans: ['Outfit', 'system-ui', 'sans-serif'],
        serif: ['Georgia', 'serif'],
        mono: ['monospace'],
      },
    },
  },
  plugins: [],
}