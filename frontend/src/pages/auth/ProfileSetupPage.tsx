import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { gql } from '@apollo/client';
import * as S from './ProfileSetupPage.styles';

const SET_USERNAME = gql`
  mutation SetUsername($username: String!) {
    setUsername(username: $username) {
      id
      username
      displayName
    }
  }
`;

const CHECK_USERNAME = gql`
  query CheckUsernameAvailability($username: String!) {
    checkUsernameAvailability(username: $username)
  }
`;

interface ProfileFormData {
  username: string;
  displayName?: string;
  bio?: string;
  photo?: FileList;
}

export const ProfileSetupPage: React.FC = () => {
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [isCheckingUsername, setIsCheckingUsername] = useState(false);
  const [usernameAvailable, setUsernameAvailable] = useState<boolean | null>(null);
  const { register, handleSubmit, watch, formState: { errors } } = useForm<ProfileFormData>();

  const username = watch('username');
  const accessToken = localStorage.getItem('accessToken');

  // Debounced username availability check
  useEffect(() => {
    if (!username || username.length < 5) {
      setUsernameAvailable(null);
      return;
    }

    const timer = setTimeout(async () => {
      setIsCheckingUsername(true);
      try {
        const response = await fetch('http://localhost:4000/graphql', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessToken}`,
          },
          body: JSON.stringify({
            query: CHECK_USERNAME.loc?.source.body,
            variables: { username },
          }),
        });

        const result = await response.json();
        setUsernameAvailable(result.data?.checkUsernameAvailability ?? null);
      } catch (error) {
        console.error('Error checking username:', error);
      } finally {
        setIsCheckingUsername(false);
      }
    }, 300); // 300ms debounce

    return () => clearTimeout(timer);
  }, [username, accessToken]);

  const onSubmit = async (data: ProfileFormData) => {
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
          query: SET_USERNAME.loc?.source.body,
          variables: { username: data.username },
        }),
      });

      const result = await response.json();

      if (result.data?.setUsername) {
        navigate('/');
      } else if (result.errors) {
        setErrorMessage(result.errors[0]?.message || 'Failed to set username');
      }
    } catch (error) {
      const err = error as Error;
      setErrorMessage(err.message || 'Failed to set username');
    } finally {
      setLoading(false);
    }
  };

  return (
    <S.Container>
      <S.Title>Complete Your Profile</S.Title>
      <S.Subtitle>Choose a unique username</S.Subtitle>

      <S.Form onSubmit={handleSubmit(onSubmit)}>
        <S.FormGroup>
          <S.Label htmlFor="username">Username</S.Label>
          <S.Input
            id="username"
            type="text"
            placeholder="johndoe"
            {...register('username', {
              required: 'Username is required',
              pattern: {
                value: /^[a-zA-Z0-9_]{5,32}$/,
                message: 'Username must be 5-32 characters (letters, numbers, underscore)',
              },
            })}
          />
          {errors.username && (
            <S.ErrorText>{errors.username.message}</S.ErrorText>
          )}
          {isCheckingUsername && (
            <S.ValidationText $status="checking">Checking...</S.ValidationText>
          )}
          {usernameAvailable === true && (
            <S.ValidationText $status="available">✓ Available</S.ValidationText>
          )}
          {usernameAvailable === false && (
            <S.ValidationText $status="taken">✗ Taken</S.ValidationText>
          )}
        </S.FormGroup>

        <S.FormGroup>
          <S.Label htmlFor="displayName">Display Name (Optional)</S.Label>
          <S.Input
            id="displayName"
            type="text"
            placeholder="John Doe"
            {...register('displayName')}
          />
        </S.FormGroup>

        <S.FormGroup>
          <S.Label htmlFor="bio">Bio (Optional)</S.Label>
          <S.Input
            id="bio"
            type="text"
            placeholder="Tell us about yourself..."
            {...register('bio')}
          />
        </S.FormGroup>

        <S.FormGroup>
          <S.Label htmlFor="photo">Profile Photo (Optional)</S.Label>
          <S.Input
            id="photo"
            type="file"
            accept="image/*"
            {...register('photo')}
          />
        </S.FormGroup>

        {errorMessage && (
          <S.ErrorMessage>{errorMessage}</S.ErrorMessage>
        )}

        <S.SubmitButton
          type="submit"
          disabled={loading || usernameAvailable === false}
          $disabled={loading || usernameAvailable === false}
        >
          {loading ? 'Setting Up Profile...' : 'Complete Profile'}
        </S.SubmitButton>
      </S.Form>
    </S.Container>
  );
};
