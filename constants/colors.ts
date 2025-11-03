// Theme colors based on your specifications
export const Colors = {
  // Light theme
  light: {
    background: 'rgb(252, 252, 252)',
    foreground: 'rgb(23, 23, 23)',
    card: 'rgb(252, 252, 252)',
    cardForeground: 'rgb(23, 23, 23)',
    popover: 'rgb(252, 252, 252)',
    popoverForeground: 'rgb(82, 82, 82)',
    primary: 'rgb(79, 70, 229)',
    primaryForeground: 'rgb(255, 255, 255)',
    secondary: 'rgb(253, 253, 253)',
    secondaryForeground: 'rgb(23, 23, 23)',
    muted: 'rgb(237, 237, 237)',
    mutedForeground: 'rgb(32, 32, 32)',
    accent: 'rgb(237, 237, 237)',
    accentForeground: 'rgb(32, 32, 32)',
    destructive: 'rgb(202, 50, 20)',
    destructiveForeground: 'rgb(255, 252, 252)',
    border: 'rgb(223, 223, 223)',
    input: 'rgb(246, 246, 246)',
    ring: 'rgb(114, 227, 173)',
    chart1: 'rgb(114, 227, 173)',
    chart2: 'rgb(59, 130, 246)',
    chart3: 'rgb(139, 92, 246)',
    chart4: 'rgb(245, 158, 11)',
    chart5: 'rgb(16, 185, 129)',
    sidebar: 'rgb(252, 252, 252)',
    sidebarForeground: 'rgb(112, 112, 112)',
    sidebarPrimary: 'rgb(114, 227, 173)',
    sidebarPrimaryForeground: 'rgb(30, 39, 35)',
    sidebarAccent: 'rgb(237, 237, 237)',
    sidebarAccentForeground: 'rgb(32, 32, 32)',
    sidebarBorder: 'rgb(223, 223, 223)',
    sidebarRing: 'rgb(114, 227, 173)',
    
    // Legacy color names for backward compatibility
    surface: 'rgb(252, 252, 252)',
    text: 'rgb(23, 23, 23)',
    textSecondary: 'rgb(107, 114, 128)',
    textLight: 'rgb(156, 163, 175)',
    borderLight: 'rgb(243, 244, 246)',
    error: 'rgb(202, 50, 20)',
    success: 'rgb(16, 185, 129)',
    warning: 'rgb(245, 158, 11)',
  },
  // Dark theme
  dark: {
    background: 'rgb(18, 18, 18)',
    foreground: 'rgb(226, 232, 240)',
    card: 'rgb(23, 23, 23)',
    cardForeground: 'rgb(226, 232, 240)',
    popover: 'rgb(36, 36, 36)',
    popoverForeground: 'rgb(169, 169, 169)',
    primary: 'rgb(79, 70, 229)',
    primaryForeground: 'rgb(221, 232, 227)',
    secondary: 'rgb(36, 36, 36)',
    secondaryForeground: 'rgb(250, 250, 250)',
    muted: 'rgb(31, 31, 31)',
    mutedForeground: 'rgb(162, 162, 162)',
    accent: 'rgb(49, 49, 49)',
    accentForeground: 'rgb(250, 250, 250)',
    destructive: 'rgb(84, 28, 21)',
    destructiveForeground: 'rgb(237, 233, 232)',
    border: 'rgb(41, 41, 41)',
    input: 'rgb(36, 36, 36)',
    ring: 'rgb(74, 222, 128)',
    chart1: 'rgb(74, 222, 128)',
    chart2: 'rgb(96, 165, 250)',
    chart3: 'rgb(167, 139, 250)',
    chart4: 'rgb(251, 191, 36)',
    chart5: 'rgb(45, 212, 191)',
    sidebar: 'rgb(18, 18, 18)',
    sidebarForeground: 'rgb(137, 137, 137)',
    sidebarPrimary: 'rgb(0, 98, 57)',
    sidebarPrimaryForeground: 'rgb(221, 232, 227)',
    sidebarAccent: 'rgb(49, 49, 49)',
    sidebarAccentForeground: 'rgb(250, 250, 250)',
    sidebarBorder: 'rgb(41, 41, 41)',
    sidebarRing: 'rgb(74, 222, 128)',
    
    // Legacy color names for backward compatibility
    surface: 'rgb(23, 23, 23)',
    text: 'rgb(226, 232, 240)',
    textSecondary: 'rgb(156, 163, 175)',
    textLight: 'rgb(107, 114, 128)',
    borderLight: 'rgb(55, 65, 81)',
    error: 'rgb(84, 28, 21)',
    success: 'rgb(45, 212, 191)',
    warning: 'rgb(251, 191, 36)',
  },
};

// Typography
export const Typography = {
  fontFamily: {
    sans: 'Outfit',
    serif: 'Georgia',
    mono: 'monospace',
  },
  fontSize: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
  },
  fontWeight: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
};

// Spacing
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  '4xl': 40,
  '5xl': 48,
  '6xl': 64,
};

// Border radius
export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
};

// Default theme (light mode)
export default Colors.light;