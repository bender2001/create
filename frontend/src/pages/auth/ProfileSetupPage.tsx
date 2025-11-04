import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { gql } from '@apollo/client';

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
  displayName: string;
  bio: string;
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
    <div style={{ maxWidth: '400px', margin: '100px auto', padding: '20px' }}>
      <h1>Complete Your Profile</h1>
      <p>Choose a unique username</p>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div style={{ marginBottom: '20px' }}>
          <label htmlFor="username">Username</label>
          <input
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
            style={{
              width: '100%',
              padding: '10px',
              fontSize: '16px',
              border: '1px solid #ccc',
              borderRadius: '4px',
            }}
          />
          {errors.username && (
            <span style={{ color: 'red', fontSize: '14px' }}>
              {errors.username.message}
            </span>
          )}
          {isCheckingUsername && <span style={{ color: '#666', fontSize: '14px' }}>Checking...</span>}
          {usernameAvailable === true && <span style={{ color: 'green', fontSize: '14px' }}>✓ Available</span>}
          {usernameAvailable === false && <span style={{ color: 'red', fontSize: '14px' }}>✗ Taken</span>}
        </div>

        {errorMessage && (
          <div style={{ color: 'red', marginBottom: '20px' }}>
            {errorMessage}
          </div>
        )}

        <button
          type="submit"
          disabled={loading || usernameAvailable === false}
          style={{
            width: '100%',
            padding: '12px',
            fontSize: '16px',
            backgroundColor: loading || usernameAvailable === false ? '#ccc' : '#0088cc',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: loading || usernameAvailable === false ? 'not-allowed' : 'pointer',
          }}
        >
          {loading ? 'Setting Username...' : 'Continue'}
        </button>
      </form>
    </div>
  );
};
