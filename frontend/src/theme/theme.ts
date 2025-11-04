export const theme = {
  colors: {
    primary: '#0088cc',
    success: '#28a745',
    danger: '#dc3545',
    secondary: '#6c757d',
    background: '#ffffff',
    backgroundLight: '#f5f5f5',
    text: '#333333',
    textLight: '#666666',
    border: '#dddddd',
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '12px',
    lg: '20px',
    xl: '40px',
  },
  borderRadius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
  },
  fontSize: {
    sm: '14px',
    md: '16px',
    lg: '24px',
  },
};

export type Theme = typeof theme;
