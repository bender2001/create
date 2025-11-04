import styled from 'styled-components';

export const InputGroup = styled.div`
  margin-bottom: ${(p) => p.theme.spacing.lg};
`;

export const Label = styled.label`
  display: block;
  margin-bottom: ${(p) => p.theme.spacing.sm};
  color: ${(p) => p.theme.colors.text};
  font-size: ${(p) => p.theme.fontSize.md};
`;

export const StyledInput = styled.input<{ $hasError?: boolean }>`
  width: 100%;
  padding: 10px 12px;
  font-size: ${(p) => p.theme.fontSize.md};
  border: 1px solid ${(p) => (p.$hasError ? p.theme.colors.danger : p.theme.colors.border)};
  border-radius: ${(p) => p.theme.borderRadius.sm};
  box-sizing: border-box;
  transition: border-color 0.2s;

  &:focus {
    outline: none;
    border-color: ${(p) => (p.$hasError ? p.theme.colors.danger : p.theme.colors.primary)};
  }

  &::placeholder {
    color: ${(p) => p.theme.colors.textLight};
  }
`;

export const ErrorText = styled.span`
  color: ${(p) => p.theme.colors.danger};
  font-size: ${(p) => p.theme.fontSize.sm};
  display: block;
  margin-top: ${(p) => p.theme.spacing.sm};
`;

export const HelperText = styled.span`
  color: ${(p) => p.theme.colors.textLight};
  font-size: ${(p) => p.theme.fontSize.sm};
  display: block;
  margin-top: ${(p) => p.theme.spacing.sm};
`;
