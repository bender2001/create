import { gql } from '@apollo/client';

export const ENABLE_2FA = gql`
  mutation Enable2FA {
    enable2FA
  }
`;
