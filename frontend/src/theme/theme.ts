// Telegram Clone Design System
// Based on Telegram's exact UX specification

export const theme = {
  colors: {
    // Primary Colors (Telegram Blue)
    primary: '#2AABEE',
    primaryDark: '#229ED9',
    primaryLight: '#6EC9F2',

    // Semantic Colors
    success: '#4DCD5E',
    danger: '#E53935',
    warning: '#FF9800',
    info: '#2AABEE',

    // Neutral Palette (Light Mode)
    background: '#FFFFFF',
    backgroundSecondary: '#F4F4F5',
    backgroundTertiary: '#E8E8E8',
    surface: '#FFFFFF',
    border: '#DADCE0',

    // Text Colors (Light Mode)
    text: '#000000',
    textSecondary: '#707579',
    textTertiary: '#AAAAAA',
    textInverse: '#FFFFFF',

    // Kept for backward compatibility
    secondary: '#707579',
    backgroundLight: '#F4F4F5',
    textLight: '#707579',
  },

  // Spacing System (4px base unit - Telegram standard)
  spacing: {
    xs: '4px',     // Tight spacing, icon padding
    sm: '8px',     // Small gaps, list item padding
    md: '12px',    // Default component spacing
    lg: '16px',    // Section spacing, card padding
    xl: '20px',    // Large section gaps
    '2xl': '24px', // Major section separation
    '3xl': '32px', // Page-level spacing
    '4xl': '48px', // Hero spacing
  },

  // Border Radius
  borderRadius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
    round: '50%',
  },

  // Typography Scale (Telegram specification)
  fontSize: {
    tiny: '11px',      // Labels, meta
    small: '13px',     // Timestamps, captions
    body: '15px',      // Messages, content
    h3: '17px',        // Subsections
    h2: '20px',        // Section headers
    h1: '28px',        // Page titles
    // Kept for compatibility
    sm: '13px',
    md: '15px',
    lg: '20px',
  },

  fontWeight: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },

  // Interactive States
  opacity: {
    hover: 0.92,
    pressed: 0.88,
    disabled: 0.4,
  },

  // Transitions
  transition: {
    fast: '150ms ease-in-out',
    normal: '250ms ease-in-out',
    slow: '350ms ease-in-out',
  },
};

export type Theme = typeof theme;
