import styled from 'styled-components';

export const Container = styled.div`
  padding: ${(p) => p.theme.spacing.xl};
  max-width: 800px;
  margin: 0 auto;
`;

export const Title = styled.h1`
  color: ${(p) => p.theme.colors.text};
  margin-bottom: ${(p) => p.theme.spacing.lg};
`;

export const Welcome = styled.h2`
  color: ${(p) => p.theme.colors.text};
  margin-bottom: ${(p) => p.theme.spacing.md};
`;

export const UserInfo = styled.p`
  color: ${(p) => p.theme.colors.textLight};
  margin-bottom: ${(p) => p.theme.spacing.sm};
`;

export const FeatureSection = styled.div`
  margin-top: ${(p) => p.theme.spacing.lg};
`;

export const FeatureList = styled.ul`
  color: ${(p) => p.theme.colors.textLight};
`;

export const ButtonGroup = styled.div`
  margin-top: 30px;
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
`;

export const Link = styled.a<{ $variant?: 'primary' | 'success' | 'secondary' }>`
  padding: 10px 20px;
  background-color: ${(p) => {
    if (p.$variant === 'success') return p.theme.colors.success;
    if (p.$variant === 'secondary') return p.theme.colors.secondary;
    return p.theme.colors.primary;
  }};
  color: white;
  text-decoration: none;
  border-radius: ${(p) => p.theme.borderRadius.sm};
  display: inline-block;

  &:hover {
    opacity: 0.9;
  }
`;

export const LogoutButton = styled.button`
  margin-top: ${(p) => p.theme.spacing.lg};
  padding: 10px 20px;
  background-color: ${(p) => p.theme.colors.danger};
  color: white;
  border: none;
  border-radius: ${(p) => p.theme.borderRadius.sm};
  cursor: pointer;

  &:hover {
    opacity: 0.9;
  }
`;
