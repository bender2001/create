import styled from 'styled-components';

const sizeMap = {
  small: '32px',
  medium: '50px',
  large: '80px',
};

export const AvatarImage = styled.img<{ $size: 'small' | 'medium' | 'large' }>`
  width: ${(p) => sizeMap[p.$size]};
  height: ${(p) => sizeMap[p.$size]};
  border-radius: 50%;
  object-fit: cover;
`;

export const AvatarFallback = styled.div<{ $size: 'small' | 'medium' | 'large' }>`
  width: ${(p) => sizeMap[p.$size]};
  height: ${(p) => sizeMap[p.$size]};
  border-radius: 50%;
  background-color: ${(p) => p.theme.colors.primary};
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${(p) => (p.$size === 'large' ? '32px' : p.$size === 'small' ? '14px' : '20px')};
  font-weight: bold;
`;
