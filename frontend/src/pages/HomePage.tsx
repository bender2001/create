import React from 'react';

export const HomePage: React.FC = () => {
  const user = localStorage.getItem('user');
  const userData = user ? JSON.parse(user) : null;

  return (
    <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Telegram Clone</h1>

      {userData ? (
        <div>
          <h2>Welcome, {userData.displayName || userData.phoneNumber}!</h2>
          <p>Phone: {userData.phoneNumber}</p>
          {userData.username && <p>Username: @{userData.username}</p>}

          <div style={{ marginTop: '20px' }}>
            <p>✅ Epic 1 Complete - Authentication System Ready</p>
            <p>Available features:</p>
            <ul>
              <li>Phone number registration with SMS verification</li>
              <li>Username system</li>
              <li>Profile management</li>
              <li>Contact discovery</li>
              <li>Multi-device sessions</li>
              <li>Two-factor authentication</li>
            </ul>
          </div>

          <div style={{ marginTop: '30px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {!userData.username && (
              <a
                href="/profile-setup"
                style={{
                  padding: '10px 20px',
                  backgroundColor: '#0088cc',
                  color: 'white',
                  textDecoration: 'none',
                  borderRadius: '4px',
                }}
              >
                Set Username
              </a>
            )}

            <a
              href="/contacts"
              style={{
                padding: '10px 20px',
                backgroundColor: '#28a745',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '4px',
              }}
            >
              View Contacts
            </a>

            <a
              href="/settings"
              style={{
                padding: '10px 20px',
                backgroundColor: '#6c757d',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '4px',
              }}
            >
              Settings
            </a>
          </div>

          <button
            onClick={() => {
              localStorage.clear();
              window.location.href = '/';
            }}
            style={{
              marginTop: '20px',
              padding: '10px 20px',
              backgroundColor: '#dc3545',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
          >
            Logout
          </button>
        </div>
      ) : (
        <div>
          <p>Open-source messaging platform built with modern technologies</p>
          <a
            href="/register"
            style={{
              display: 'inline-block',
              marginTop: '20px',
              padding: '12px 24px',
              backgroundColor: '#0088cc',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '4px',
            }}
          >
            Get Started
          </a>
        </div>
      )}
    </div>
  );
};
