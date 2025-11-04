import React, { useState, useEffect } from 'react';
import { gql } from '@apollo/client';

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
    return <div style={{ padding: '40px' }}>Loading sessions...</div>;
  }

  return (
    <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Active Sessions</h1>
      <p>Manage devices where you're logged in</p>

      <div style={{ marginTop: '20px' }}>
        {sessions.map((session) => (
          <div
            key={session.id}
            style={{
              padding: '15px',
              marginBottom: '10px',
              border: '1px solid #ddd',
              borderRadius: '8px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong>{session.platform.toUpperCase()}</strong>
                <div style={{ fontSize: '14px', color: '#666' }}>
                  Device: {session.deviceId}
                </div>
                <div style={{ fontSize: '14px', color: '#666' }}>
                  IP: {session.ipAddress}
                </div>
                <div style={{ fontSize: '14px', color: '#666' }}>
                  Last Active: {new Date(session.lastActive).toLocaleString()}
                </div>
              </div>
              <button
                onClick={() => revokeSession(session.id)}
                style={{
                  padding: '8px 16px',
                  backgroundColor: '#dc3545',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                }}
              >
                Revoke
              </button>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={() => window.history.back()}
        style={{
          marginTop: '20px',
          padding: '10px 20px',
          backgroundColor: '#6c757d',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
        }}
      >
        Back
      </button>
    </div>
  );
};
