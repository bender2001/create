import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { REGISTER_PHONE } from '../../graphql/mutations/registerPhone';

interface RegisterFormData {
  phoneNumber: string;
}

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState('');
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterFormData>();
  // Using fetch for now - Apollo Client will be configured in later stories
  const [loading, setLoading] = useState(false);

  const registerPhone = async (phoneNumber: string) => {
    const response = await fetch('http://localhost:4000/graphql', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query: REGISTER_PHONE.loc?.source.body,
        variables: { phoneNumber },
      }),
    });
    return response.json();
  };

  const onSubmit = async (data: RegisterFormData) => {
    try {
      setErrorMessage('');
      setLoading(true);
      const result = await registerPhone(data.phoneNumber);

      if (result.data?.registerPhone?.success) {
        // Navigate to verification page with phone number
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
    <div style={{ maxWidth: '400px', margin: '100px auto', padding: '20px' }}>
      <h1>Register</h1>
      <p>Enter your phone number to get started</p>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div style={{ marginBottom: '20px' }}>
          <label htmlFor="phoneNumber">Phone Number</label>
          <input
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
            style={{
              width: '100%',
              padding: '10px',
              fontSize: '16px',
              border: '1px solid #ccc',
              borderRadius: '4px',
            }}
          />
          {errors.phoneNumber && (
            <span style={{ color: 'red', fontSize: '14px' }}>
              {errors.phoneNumber.message}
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
          {loading ? 'Sending...' : 'Send Verification Code'}
        </button>
      </form>
    </div>
  );
};
