import React, { useState, useEffect } from 'react';
import { gql } from '@apollo/client';
import * as S from './SessionsPage.styles';

const GET_SESSIONS = gql`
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

const REVOKE_SESSION = gql`
  mutation RevokeSession($sessionId: String!) {
    revokeSession(sessionId: $sessionId)
  }
`;

interface Session {
  id: string;
  deviceId: string;
  platform: string;
  ipAddress: string;
  lastActive: string;
}

export const SessionsPage: React.FC = () => {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);
  const accessToken = localStorage.getItem('accessToken');

  const loadSessions = async () => {
    try {
      const response = await fetch('http://localhost:4000/graphql', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          query: GET_SESSIONS.loc?.source.body,
        }),
      });

      const result = await response.json();
      if (result.data?.getActiveSessions) {
        setSessions(result.data.getActiveSessions);
      }
    } catch (error) {
      console.error('Failed to load sessions:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadSessions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const revokeSession = async (sessionId: string) => {
    try {
      const response = await fetch('http://localhost:4000/graphql', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          query: REVOKE_SESSION.loc?.source.body,
          variables: { sessionId },
        }),
      });

      const result = await response.json();
      if (result.data?.revokeSession) {
        loadSessions(); // Reload sessions after revocation
      }
    } catch (error) {
      console.error('Failed to revoke session:', error);
    }
  };

  if (loading) {
    return <S.LoadingText>Loading sessions...</S.LoadingText>;
  }

  return (
    <S.Container>
      <S.Title>Active Sessions</S.Title>
      <S.Subtitle>Manage devices where you're logged in</S.Subtitle>

      <S.SessionList>
        {sessions.map((session) => (
          <S.SessionCard key={session.id}>
            <S.SessionInfo>
              <S.SessionDetails>
                <S.Platform>{session.platform.toUpperCase()}</S.Platform>
                <S.DetailText>
                  Device: {session.deviceId}
                </S.DetailText>
                <S.DetailText>
                  IP: {session.ipAddress}
                </S.DetailText>
                <S.DetailText>
                  Last Active: {new Date(session.lastActive).toLocaleString()}
                </S.DetailText>
              </S.SessionDetails>
              <S.RevokeButton onClick={() => revokeSession(session.id)}>
                Revoke
              </S.RevokeButton>
            </S.SessionInfo>
          </S.SessionCard>
        ))}
      </S.SessionList>

      <S.BackButton onClick={() => window.history.back()}>
        Back
      </S.BackButton>
    </S.Container>
  );
};
