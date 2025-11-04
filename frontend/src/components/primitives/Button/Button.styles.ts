import styled from 'styled-components';

export const StyledButton = styled.button<{
  $variant: 'primary' | 'secondary' | 'danger' | 'success';
  $disabled?: boolean;
  $fullWidth?: boolean;
}>`
  padding: 12px 24px;
  font-size: ${(p) => p.theme.fontSize.md};
  font-weight: 500;
  border: none;
  border-radius: ${(p) => p.theme.borderRadius.sm};
  cursor: ${(p) => (p.$disabled ? 'not-allowed' : 'pointer')};
  transition: opacity 0.2s;
  width: ${(p) => (p.$fullWidth ? '100%' : 'auto')};

  background-color: ${(p) => {
    if (p.$disabled) return p.theme.colors.border;
    switch (p.$variant) {
      case 'primary':
        return p.theme.colors.primary;
      case 'secondary':
        return p.theme.colors.secondary;
      case 'danger':
        return p.theme.colors.danger;
      case 'success':
        return p.theme.colors.success;
      default:
        return p.theme.colors.primary;
    }
  }};

  color: white;

  &:hover:not(:disabled) {
    opacity: 0.9;
  }

  &:active:not(:disabled) {
    opacity: 0.8;
  }
`;
