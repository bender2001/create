import React from 'react';
import { Outlet } from 'react-router-dom';
import { Container, Header, Main, Footer, Title } from './Layout.styles';

export const Layout: React.FC = () => {
  return (
    <Container>
      <Header>
        <Title>{{PROJECT_NAME}}</Title>
      </Header>
      <Main>
        <Outlet />
      </Main>
      <Footer>
        <p>&copy; {new Date().getFullYear()} {{PROJECT_NAME}}. All rights reserved.</p>
      </Footer>
    </Container>
  );
};
