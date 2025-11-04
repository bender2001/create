import { gql } from '@apollo/client';

export const VERIFY_2FA = gql`
  mutation Verify2FA($token: String!) {
    verify2FA(token: $token)
  }
`;
