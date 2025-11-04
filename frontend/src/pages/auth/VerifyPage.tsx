import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { VERIFY_PHONE } from '../../graphql/mutations/verifyPhone';

interface VerifyFormData {
  code: string;
}

export const VerifyPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const phoneNumber = searchParams.get('phone') || '';
  const [errorMessage, setErrorMessage] = useState('');
  const { register, handleSubmit, formState: { errors } } = useForm<VerifyFormData>();
  // Using fetch for now - Apollo Client will be configured in later stories
  const [loading, setLoading] = useState(false);

  const verifyPhone = async (phoneNumber: string, code: string) => {
    const response = await fetch('http://localhost:4000/graphql', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query: VERIFY_PHONE.loc?.source.body,
        variables: { input: { phoneNumber, code } },
      }),
    });
    return response.json();
  };

  const onSubmit = async (data: VerifyFormData) => {
    try {
      setErrorMessage('');
      setLoading(true);
      const result = await verifyPhone(phoneNumber, data.code);

      if (result.data?.verifyPhone) {
        const { accessToken, refreshToken, user } = result.data.verifyPhone;

        // Store tokens
        localStorage.setItem('accessToken', accessToken);
        localStorage.setItem('refreshToken', refreshToken);
        localStorage.setItem('user', JSON.stringify(user));

        // Navigate to main app (or profile setup if no username)
        navigate('/');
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
    <div style={{ maxWidth: '400px', margin: '100px auto', padding: '20px' }}>
      <h1>Verify Phone Number</h1>
      <p>Enter the 6-digit code sent to {phoneNumber}</p>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div style={{ marginBottom: '20px' }}>
          <label htmlFor="code">Verification Code</label>
          <input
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
          {errors.code && (
            <span style={{ color: 'red', fontSize: '14px' }}>
              {errors.code.message}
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
          {loading ? 'Verifying...' : 'Verify'}
        </button>

        <button
          type="button"
          onClick={() => navigate('/register')}
          style={{
            width: '100%',
            padding: '12px',
            marginTop: '10px',
            fontSize: '14px',
            backgroundColor: 'transparent',
            color: '#0088cc',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          Resend Code
        </button>
      </form>
    </div>
  );
};
