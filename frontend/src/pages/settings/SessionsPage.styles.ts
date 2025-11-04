import styled from 'styled-components';

export const Container = styled.div`
  padding: ${(p) => p.theme.spacing.xl};
  max-width: 800px;
  margin: 0 auto;
`;

export const Title = styled.h1`
  color: ${(p) => p.theme.colors.text};
`;

export const Subtitle = styled.p`
  color: ${(p) => p.theme.colors.textLight};
`;

export const SessionList = styled.div`
  margin-top: ${(p) => p.theme.spacing.lg};
`;

export const SessionCard = styled.div`
  padding: 15px;
  margin-bottom: 10px;
  border: 1px solid ${(p) => p.theme.colors.border};
  border-radius: ${(p) => p.theme.borderRadius.md};
`;

export const SessionInfo = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const SessionDetails = styled.div`
  flex: 1;
`;

export const Platform = styled.strong`
  color: ${(p) => p.theme.colors.text};
  display: block;
  margin-bottom: ${(p) => p.theme.spacing.xs};
`;

export const DetailText = styled.div`
  font-size: ${(p) => p.theme.fontSize.sm};
  color: ${(p) => p.theme.colors.textLight};
  margin-bottom: ${(p) => p.theme.spacing.xs};
`;

export const RevokeButton = styled.button`
  padding: 8px 16px;
  background-color: ${(p) => p.theme.colors.danger};
  color: white;
  border: none;
  border-radius: ${(p) => p.theme.borderRadius.sm};
  cursor: pointer;

  &:hover {
    opacity: 0.9;
  }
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

export const LoadingText = styled.div`
  padding: ${(p) => p.theme.spacing.xl};
  text-align: center;
  color: ${(p) => p.theme.colors.textLight};
`;
