import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { REGISTER_PHONE } from '../../graphql/mutations/registerPhone';
import * as S from './RegisterPage.styles';

interface RegisterFormData {
  phoneNumber: string;
}

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterFormData>();

  const onSubmit = async (data: RegisterFormData) => {
    try {
      setErrorMessage('');
      setLoading(true);

      const response = await fetch('http://localhost:4000/graphql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: REGISTER_PHONE.loc?.source.body,
          variables: { phoneNumber: data.phoneNumber },
        }),
      });

      const result = await response.json();

      if (result.data?.registerPhone?.success) {
        navigate(`/verify?phone=${encodeURIComponent(data.phoneNumber)}`);
      } else if (result.errors) {
        setErrorMessage(result.errors[0]?.message || 'Failed to send verification code');
      }
    } catch (error) {
      const err = error as Error;
      setErrorMessage(err.message || 'Failed to send verification code');
    } finally {
      setLoading(false);
    }
  };

  return (
    <S.Container>
      <S.Title>Register</S.Title>
      <S.Subtitle>Enter your phone number to get started</S.Subtitle>

      <S.Form onSubmit={handleSubmit(onSubmit)}>
        <S.FormGroup>
          <S.Label htmlFor="phoneNumber">Phone Number</S.Label>
          <S.Input
            id="phoneNumber"
            type="tel"
            placeholder="+1234567890"
            {...register('phoneNumber', {
              required: 'Phone number is required',
              pattern: {
                value: /^\+[1-9]\d{1,14}$/,
                message: 'Phone number must be in E.164 format (e.g., +12345678900)',
              },
            })}
          />
          {errors.phoneNumber && (
            <S.ErrorText>{errors.phoneNumber.message}</S.ErrorText>
          )}
        </S.FormGroup>

        {errorMessage && (
          <S.ErrorMessage>{errorMessage}</S.ErrorMessage>
        )}

        <S.SubmitButton type="submit" disabled={loading} $disabled={loading}>
          {loading ? 'Sending...' : 'Send Verification Code'}
        </S.SubmitButton>
      </S.Form>
    </S.Container>
  );
};
