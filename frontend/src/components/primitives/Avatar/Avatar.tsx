import React from 'react';
import { User } from 'lucide-react';
import * as S from './Avatar.styles';

interface AvatarProps {
  src?: string;
  alt?: string;
  size?: 'small' | 'medium' | 'large';
  fallback?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
  src,
  alt,
  size = 'medium',
  fallback,
}) => {
  if (src) {
    return <S.AvatarImage src={src} alt={alt || 'Avatar'} $size={size} />;
  }

  return (
    <S.AvatarFallback $size={size}>
      {fallback ? fallback.charAt(0).toUpperCase() : <User size={size === 'large' ? 32 : size === 'small' ? 16 : 24} />}
    </S.AvatarFallback>
  );
};
