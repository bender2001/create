import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { gql } from '@apollo/client';
import * as S from './TwoFactorPage.styles';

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
    <S.Container>
      <S.Title>Two-Factor Authentication</S.Title>

      {!setup2FAMode ? (
        <div>
          <S.Description>Add an extra layer of security to your account</S.Description>
          <S.PrimaryButton onClick={start2FASetup} disabled={loading} $disabled={loading}>
            {loading ? 'Setting up...' : 'Enable 2FA'}
          </S.PrimaryButton>
        </div>
      ) : (
        <div>
          <S.Description>Scan this QR code with your authenticator app:</S.Description>
          {qrCodeUrl && (
            <S.QRCodeImage src={qrCodeUrl} alt="2FA QR Code" />
          )}

          <S.Form onSubmit={handleSubmit(onSubmit)}>
            <S.FormGroup>
              <S.Label htmlFor="token">Enter 6-digit code from your app:</S.Label>
              <S.TokenInput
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
              />
              {errors.token && (
                <S.ErrorText>{errors.token.message}</S.ErrorText>
              )}
            </S.FormGroup>

            {errorMessage && (
              <S.ErrorMessage>{errorMessage}</S.ErrorMessage>
            )}

            <S.PrimaryButton type="submit" disabled={loading} $disabled={loading}>
              {loading ? 'Verifying...' : 'Verify and Enable'}
            </S.PrimaryButton>
          </S.Form>
        </div>
      )}

      <S.SecondaryButton onClick={() => window.history.back()}>
        Cancel
      </S.SecondaryButton>
    </S.Container>
  );
};
