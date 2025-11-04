import { gql } from '@apollo/client';

export const GET_ACTIVE_SESSIONS = gql`
  query GetActiveSessions {
    getActiveSessions {
      id
      deviceId
      platform
      ipAddress
      lastActive
      createdAt
    }
  }
`;
