import { createGlobalStyle } from 'styled-components';

export const GlobalStyles = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html, body {
    height: 100%;
    width: 100%;
  }

  body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    font-size: 15px;
    font-weight: 400;
    line-height: 1.5;
    color: ${(p) => p.theme.colors.text};
    background-color: ${(p) => p.theme.colors.background};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  #root {
    min-height: 100vh;
  }

  h1 {
    font-size: ${(p) => p.theme.fontSize.h1};
    font-weight: ${(p) => p.theme.fontWeight.bold};
    line-height: 1.2;
    color: ${(p) => p.theme.colors.text};
  }

  h2 {
    font-size: ${(p) => p.theme.fontSize.h2};
    font-weight: ${(p) => p.theme.fontWeight.semibold};
    line-height: 1.3;
    color: ${(p) => p.theme.colors.text};
  }

  h3 {
    font-size: ${(p) => p.theme.fontSize.h3};
    font-weight: ${(p) => p.theme.fontWeight.semibold};
    line-height: 1.4;
    color: ${(p) => p.theme.colors.text};
  }

  button {
    font-family: inherit;
  }

  input, textarea {
    font-family: inherit;
  }

  a {
    color: ${(p) => p.theme.colors.primary};
    text-decoration: none;

    &:hover {
      opacity: ${(p) => p.theme.opacity.hover};
    }
  }

  /* Focus styles for accessibility */
  *:focus-visible {
    outline: 2px solid ${(p) => p.theme.colors.primary};
    outline-offset: 2px;
  }
`;
