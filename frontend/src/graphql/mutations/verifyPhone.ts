import { gql } from '@apollo/client';

const VERIFY_PHONE = gql`
  mutation VerifyPhone($input: VerifyPhoneInput!) {
    verifyPhone(input: $input) {
      accessToken
      refreshToken
      user {
        id
        phoneNumber
        username
        displayName
      }
    }
  }
`;

export interface VerifyPhoneInput {
  phoneNumber: string;
  code: string;
}

export interface VerifyPhoneVariables {
  input: VerifyPhoneInput;
}

export interface VerifyPhoneData {
  verifyPhone: {
    accessToken: string;
    refreshToken: string;
    user: {
      id: string;
      phoneNumber: string;
      username?: string;
      displayName: string;
    };
  };
}

export { VERIFY_PHONE };
