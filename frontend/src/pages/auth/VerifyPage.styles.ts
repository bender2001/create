import styled from 'styled-components';

export const Container = styled.div`
  max-width: 400px;
  margin: 100px auto;
  padding: ${(p) => p.theme.spacing.lg};
`;

export const Title = styled.h1`
  color: ${(p) => p.theme.colors.text};
  margin-bottom: ${(p) => p.theme.spacing.md};
`;

export const Subtitle = styled.p`
  color: ${(p) => p.theme.colors.textLight};
  margin-bottom: ${(p) => p.theme.spacing.lg};
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
`;

export const FormGroup = styled.div`
  margin-bottom: ${(p) => p.theme.spacing.lg};
`;

export const Label = styled.label`
  display: block;
  margin-bottom: ${(p) => p.theme.spacing.sm};
  color: ${(p) => p.theme.colors.text};
`;

export const CodeInput = styled.input`
  width: 100%;
  padding: 10px;
  font-size: ${(p) => p.theme.fontSize.lg};
  text-align: center;
  letter-spacing: 8px;
  border: 1px solid ${(p) => p.theme.colors.border};
  border-radius: ${(p) => p.theme.borderRadius.sm};
  box-sizing: border-box;

  &:focus {
    outline: none;
    border-color: ${(p) => p.theme.colors.primary};
  }
`;

export const ErrorText = styled.span`
  color: ${(p) => p.theme.colors.danger};
  font-size: ${(p) => p.theme.fontSize.sm};
  display: block;
  margin-top: ${(p) => p.theme.spacing.sm};
`;

export const ErrorMessage = styled.div`
  color: ${(p) => p.theme.colors.danger};
  margin-bottom: ${(p) => p.theme.spacing.lg};
  padding: ${(p) => p.theme.spacing.md};
  background-color: #ffe6e6;
  border-radius: ${(p) => p.theme.borderRadius.sm};
`;

export const SubmitButton = styled.button<{ $disabled?: boolean }>`
  width: 100%;
  padding: 12px;
  font-size: ${(p) => p.theme.fontSize.md};
  background-color: ${(p) => p.$disabled ? p.theme.colors.border : p.theme.colors.primary};
  color: white;
  border: none;
  border-radius: ${(p) => p.theme.borderRadius.sm};
  cursor: ${(p) => p.$disabled ? 'not-allowed' : 'pointer'};

  &:hover:not(:disabled) {
    opacity: 0.9;
  }
`;

export const SecondaryButton = styled.button`
  width: 100%;
  padding: 12px;
  margin-top: 10px;
  font-size: ${(p) => p.theme.fontSize.sm};
  background-color: transparent;
  color: ${(p) => p.theme.colors.primary};
  border: none;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;
