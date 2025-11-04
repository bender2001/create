import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { VERIFY_PHONE } from '../../graphql/mutations/verifyPhone';
import * as S from './VerifyPage.styles';

interface VerifyFormData {
  code: string;
}

export const VerifyPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const phoneNumber = searchParams.get('phone') || '';
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<VerifyFormData>();

  const onSubmit = async (data: VerifyFormData) => {
    try {
      setErrorMessage('');
      setLoading(true);

      const response = await fetch('http://localhost:4000/graphql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: VERIFY_PHONE.loc?.source.body,
          variables: {
            input: {
              phoneNumber,
              code: data.code,
            },
          },
        }),
      });

      const result = await response.json();

      if (result.data?.verifyPhone) {
        const { accessToken, refreshToken, user } = result.data.verifyPhone;

        // Store tokens
        localStorage.setItem('accessToken', accessToken);
        localStorage.setItem('refreshToken', refreshToken);
        localStorage.setItem('user', JSON.stringify(user));

        // Navigate to profile setup if no username, otherwise home
        if (!user.username) {
          navigate('/profile-setup');
        } else {
          navigate('/');
        }
      } else if (result.errors) {
        const errorCode = result.errors[0]?.extensions?.code;

        if (errorCode === 'CODE_EXPIRED') {
          setErrorMessage('Verification code expired. Please request a new one.');
        } else if (errorCode === 'CODE_INVALID') {
          setErrorMessage('Invalid verification code. Please try again.');
        } else {
          setErrorMessage(result.errors[0]?.message || 'Verification failed');
        }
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
      <S.Title>Verify Phone Number</S.Title>
      <S.Subtitle>Enter the 6-digit code sent to {phoneNumber}</S.Subtitle>

      <S.Form onSubmit={handleSubmit(onSubmit)}>
        <S.FormGroup>
          <S.Label htmlFor="code">Verification Code</S.Label>
          <S.CodeInput
            id="code"
            type="text"
            placeholder="123456"
            maxLength={6}
            {...register('code', {
              required: 'Verification code is required',
              pattern: {
                value: /^\d{6}$/,
                message: 'Code must be 6 digits',
              },
            })}
          />
          {errors.code && (
            <S.ErrorText>{errors.code.message}</S.ErrorText>
          )}
        </S.FormGroup>

        {errorMessage && (
          <S.ErrorMessage>{errorMessage}</S.ErrorMessage>
        )}

        <S.SubmitButton type="submit" disabled={loading} $disabled={loading}>
          {loading ? 'Verifying...' : 'Verify'}
        </S.SubmitButton>

        <S.SecondaryButton
          type="button"
          onClick={() => navigate('/register')}
        >
          Resend Code
        </S.SecondaryButton>
      </S.Form>
    </S.Container>
  );
};
