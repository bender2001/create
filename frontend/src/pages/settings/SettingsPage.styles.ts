import styled from 'styled-components';

export const Container = styled.div`
  padding: ${(p) => p.theme.spacing.xl};
  max-width: 600px;
  margin: 0 auto;
`;

export const Title = styled.h1`
  color: ${(p) => p.theme.colors.text};
`;

export const AccountInfo = styled.div`
  margin-bottom: 30px;
  padding: ${(p) => p.theme.spacing.lg};
  background-color: ${(p) => p.theme.colors.backgroundLight};
  border-radius: ${(p) => p.theme.borderRadius.md};
`;

export const SectionTitle = styled.h3`
  color: ${(p) => p.theme.colors.text};
  margin-bottom: ${(p) => p.theme.spacing.md};
`;

export const SettingsItem = styled.div`
  padding: 15px;
  margin-bottom: 10px;
  background-color: ${(p) => p.theme.colors.background};
  border: 1px solid ${(p) => p.theme.colors.border};
  border-radius: ${(p) => p.theme.borderRadius.md};
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: ${(p) => p.theme.colors.backgroundLight};
  }
`;

export const ItemTitle = styled.strong`
  color: ${(p) => p.theme.colors.text};
`;

export const ItemDescription = styled.div`
  font-size: ${(p) => p.theme.fontSize.sm};
  color: ${(p) => p.theme.colors.textLight};
  margin-top: ${(p) => p.theme.spacing.xs};
`;

export const BackButton = styled.button`
  margin-top: ${(p) => p.theme.spacing.lg};
  padding: 10px 20px;
  background-color: ${(p) => p.theme.colors.secondary};
  color: white;
  border: none;
  border-radius: ${(p) => p.theme.borderRadius.sm};
  cursor: pointer;

  &:hover {
    opacity: 0.9;
  }
`;
