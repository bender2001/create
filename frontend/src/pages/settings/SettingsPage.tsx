import React from 'react';
import { useNavigate } from 'react-router-dom';

export const SettingsPage: React.FC = () => {
  const navigate = useNavigate();
  const user = localStorage.getItem('user');
  const userData = user ? JSON.parse(user) : null;

  return (
    <div style={{ padding: '40px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>Settings</h1>

      {userData && (
        <div style={{ marginBottom: '30px', padding: '20px', backgroundColor: '#f5f5f5', borderRadius: '8px' }}>
          <h3>Account Info</h3>
          <p><strong>Phone:</strong> {userData.phoneNumber}</p>
          {userData.username && <p><strong>Username:</strong> @{userData.username}</p>}
          <p><strong>Display Name:</strong> {userData.displayName}</p>
        </div>
      )}

      <div>
        <h3>Security</h3>

        <div
          onClick={() => navigate('/settings/sessions')}
          style={{
            padding: '15px',
            marginBottom: '10px',
            backgroundColor: 'white',
            border: '1px solid #ddd',
            borderRadius: '8px',
            cursor: 'pointer',
          }}
        >
          <strong>Active Sessions</strong>
          <div style={{ fontSize: '14px', color: '#666' }}>Manage devices where you're logged in</div>
        </div>

        <div
          onClick={() => navigate('/settings/2fa')}
          style={{
            padding: '15px',
            marginBottom: '10px',
            backgroundColor: 'white',
            border: '1px solid #ddd',
            borderRadius: '8px',
            cursor: 'pointer',
          }}
        >
          <strong>Two-Factor Authentication</strong>
          <div style={{ fontSize: '14px', color: '#666' }}>Add extra security to your account</div>
        </div>

        <div
          onClick={() => navigate('/contacts')}
          style={{
            padding: '15px',
            marginBottom: '10px',
            backgroundColor: 'white',
            border: '1px solid #ddd',
            borderRadius: '8px',
            cursor: 'pointer',
          }}
        >
          <strong>Contacts</strong>
          <div style={{ fontSize: '14px', color: '#666' }}>View and manage your contacts</div>
        </div>
      </div>

      <button
        onClick={() => navigate('/')}
        style={{
          marginTop: '30px',
          padding: '10px 20px',
          backgroundColor: '#6c757d',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
        }}
      >
        Back to Home
      </button>
    </div>
  );
};
