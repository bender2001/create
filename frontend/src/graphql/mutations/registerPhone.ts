import { gql } from '@apollo/client';

const REGISTER_PHONE = gql`
  mutation RegisterPhone($phoneNumber: String!) {
    registerPhone(phoneNumber: $phoneNumber) {
      success
      message
    }
  }
`;

export interface RegisterPhoneVariables {
  phoneNumber: string;
}

export interface RegisterPhoneData {
  registerPhone: {
    success: boolean;
    message: string;
  };
}

export { REGISTER_PHONE };
