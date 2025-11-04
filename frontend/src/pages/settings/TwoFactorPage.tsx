import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { gql } from '@apollo/client';

const ENABLE_2FA = gql`
  mutation Enable2FA {
    enable2FA
  }
`;

const VERIFY_2FA = gql`
  mutation Verify2FA($token: String!) {
    verify2FA(token: $token)
  }
`;

interface TwoFactorFormData {
  token: string;
}

export const TwoFactorPage: React.FC = () => {
  const [qrCodeUrl, setQrCodeUrl] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [setup2FAMode, setSetup2FAMode] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<TwoFactorFormData>();
  const accessToken = localStorage.getItem('accessToken');

  const start2FASetup = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:4000/graphql', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          query: ENABLE_2FA.loc?.source.body,
        }),
      });

      const result = await response.json();
      if (result.data?.enable2FA) {
        setQrCodeUrl(result.data.enable2FA);
        setSetup2FAMode(true);
      }
    } catch (error) {
      console.error('Failed to setup 2FA:', error);
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data: TwoFactorFormData) => {
    try {
      setErrorMessage('');
      setLoading(true);

      const response = await fetch('http://localhost:4000/graphql', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          query: VERIFY_2FA.loc?.source.body,
          variables: { token: data.token },
        }),
      });

      const result = await response.json();

      if (result.data?.verify2FA) {
        alert('2FA enabled successfully!');
        window.history.back();
      } else if (result.errors) {
        setErrorMessage(result.errors[0]?.message || 'Invalid 2FA token');
      }
    } catch (error) {
      const err = error as Error;
      setErrorMessage(err.message || 'Verification failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '500px', margin: '100px auto', padding: '20px' }}>
      <h1>Two-Factor Authentication</h1>

      {!setup2FAMode ? (
        <div>
          <p>Add an extra layer of security to your account</p>
          <button
            onClick={start2FASetup}
            disabled={loading}
            style={{
              padding: '12px 24px',
              fontSize: '16px',
              backgroundColor: loading ? '#ccc' : '#0088cc',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: loading ? 'not-allowed' : 'pointer',
            }}
          >
            {loading ? 'Setting up...' : 'Enable 2FA'}
          </button>
        </div>
      ) : (
        <div>
          <p>Scan this QR code with your authenticator app:</p>
          {qrCodeUrl && (
            <img
              src={qrCodeUrl}
              alt="2FA QR Code"
              style={{ width: '256px', height: '256px', marginBottom: '20px' }}
            />
          )}

          <form onSubmit={handleSubmit(onSubmit)}>
            <div style={{ marginBottom: '20px' }}>
              <label htmlFor="token">Enter 6-digit code from your app:</label>
              <input
                id="token"
                type="text"
                placeholder="123456"
                maxLength={6}
                {...register('token', {
                  required: '2FA token is required',
                  pattern: {
                    value: /^\d{6}$/,
                    message: 'Token must be 6 digits',
                  },
                })}
                style={{
                  width: '100%',
                  padding: '10px',
                  fontSize: '24px',
                  textAlign: 'center',
                  letterSpacing: '8px',
                  border: '1px solid #ccc',
                  borderRadius: '4px',
                }}
              />
              {errors.token && (
                <span style={{ color: 'red', fontSize: '14px' }}>
                  {errors.token.message}
                </span>
              )}
            </div>

            {errorMessage && (
              <div style={{ color: 'red', marginBottom: '20px' }}>
                {errorMessage}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                padding: '12px',
                fontSize: '16px',
                backgroundColor: loading ? '#ccc' : '#0088cc',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: loading ? 'not-allowed' : 'pointer',
              }}
            >
              {loading ? 'Verifying...' : 'Verify and Enable'}
            </button>
          </form>
        </div>
      )}

      <button
        onClick={() => window.history.back()}
        style={{
          marginTop: '20px',
          padding: '10px 20px',
          backgroundColor: 'transparent',
          color: '#0088cc',
          border: 'none',
          cursor: 'pointer',
        }}
      >
        Cancel
      </button>
    </div>
  );
};
