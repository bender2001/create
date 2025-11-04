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

export const SearchInput = styled.input`
  width: 100%;
  padding: 12px;
  margin-bottom: ${(p) => p.theme.spacing.lg};
  font-size: ${(p) => p.theme.fontSize.md};
  border: 1px solid ${(p) => p.theme.colors.border};
  border-radius: ${(p) => p.theme.borderRadius.md};
  box-sizing: border-box;

  &:focus {
    outline: none;
    border-color: ${(p) => p.theme.colors.primary};
  }
`;

export const ContactList = styled.div``;

export const ContactCard = styled.div`
  padding: 15px;
  margin-bottom: 10px;
  border: 1px solid ${(p) => p.theme.colors.border};
  border-radius: ${(p) => p.theme.borderRadius.md};
  display: flex;
  align-items: center;
  gap: 15px;
`;

export const Avatar = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background-color: ${(p) => p.theme.colors.primary};
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-weight: bold;
`;

export const ContactInfo = styled.div`
  flex: 1;
`;

export const ContactName = styled.strong`
  color: ${(p) => p.theme.colors.text};
  display: block;
`;

export const ContactDetail = styled.div`
  font-size: ${(p) => p.theme.fontSize.sm};
  color: ${(p) => p.theme.colors.textLight};
  margin-top: ${(p) => p.theme.spacing.xs};
`;

export const EmptyState = styled.p`
  color: ${(p) => p.theme.colors.textLight};
  text-align: center;
  padding: ${(p) => p.theme.spacing.xl};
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
