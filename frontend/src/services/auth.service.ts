import { gql } from '@apollo/client';

export const REGISTER_PHONE = gql`
  mutation RegisterPhone($phoneNumber: String!) {
    registerPhone(phoneNumber: $phoneNumber) {
      success
      message
    }
  }
`;

export const VERIFY_PHONE = gql`
  mutation VerifyPhone($input: VerifyPhoneInput!) {
    verifyPhone(input: $input) {
      accessToken
      refreshToken
      user {
        id
        phoneNumber
        username
        displayName
        bio
        profilePhotoUrl
      }
    }
  }
`;

export const SET_USERNAME = gql`
  mutation SetUsername($username: String!) {
    setUsername(username: $username) {
      id
      username
      displayName
    }
  }
`;

export const CHECK_USERNAME_AVAILABILITY = gql`
  query CheckUsernameAvailability($username: String!) {
    checkUsernameAvailability(username: $username)
  }
`;

export const UPDATE_PROFILE = gql`
  mutation UpdateProfile($input: UpdateProfileInput!) {
    updateProfile(input: $input) {
      id
      displayName
      bio
    }
  }
`;

export const GET_CONTACTS = gql`
  query GetContacts {
    getContacts {
      id
      phoneNumber
      username
      displayName
      profilePhotoUrl
    }
  }
`;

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

export const REVOKE_SESSION = gql`
  mutation RevokeSession($sessionId: String!) {
    revokeSession(sessionId: $sessionId)
  }
`;

export const ENABLE_2FA = gql`
  mutation Enable2FA {
    enable2FA
  }
`;

export const VERIFY_2FA = gql`
  mutation Verify2FA($token: String!) {
    verify2FA(token: $token)
  }
`;
