import React from 'react';
import styled from 'styled-components';
import { Rocket } from 'lucide-react';

const HomeContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 400px;
  text-align: center;
`;

const IconWrapper = styled.div`
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const Title = styled.h2`
  font-size: ${({ theme }) => theme.fontSizes.xxxl};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  margin-bottom: ${({ theme }) => theme.spacing.md};
  color: ${({ theme }) => theme.colors.dark};
`;

const Description = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.lg};
  color: ${({ theme }) => theme.colors.textMuted};
  max-width: 600px;
`;

export const Home: React.FC = () => {
  return (
    <HomeContainer>
      <IconWrapper>
        <Rocket size={64} />
      </IconWrapper>
      <Title>Welcome to {{PROJECT_NAME}}</Title>
      <Description>
        Your project is ready! Start building amazing features with React, TypeScript, and GraphQL.
      </Description>
    </HomeContainer>
  );
};
