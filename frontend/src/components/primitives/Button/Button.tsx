import React from 'react';
import * as S from './Button.styles';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'secondary' | 'danger' | 'success';
  disabled?: boolean;
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  disabled = false,
  fullWidth = false,
}) => {
  return (
    <S.StyledButton
      type={type}
      onClick={onClick}
      disabled={disabled}
      $variant={variant}
      $fullWidth={fullWidth}
      $disabled={disabled}
    >
      {children}
    </S.StyledButton>
  );
};
