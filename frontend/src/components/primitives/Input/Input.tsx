import React, { forwardRef } from 'react';
import * as S from './Input.styles';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, ...props }, ref) => {
    return (
      <S.InputGroup>
        {label && <S.Label htmlFor={props.id}>{label}</S.Label>}
        <S.StyledInput ref={ref} {...props} $hasError={!!error} />
        {error && <S.ErrorText>{error}</S.ErrorText>}
        {helperText && !error && <S.HelperText>{helperText}</S.HelperText>}
      </S.InputGroup>
    );
  }
);

Input.displayName = 'Input';
