import { gql } from '@apollo/client';

export const SYNC_CONTACTS = gql`
  mutation SyncContacts($phoneNumbers: [String!]!) {
    syncContacts(phoneNumbers: $phoneNumbers) {
      id
      phoneNumber
      username
      displayName
    }
  }
`;
