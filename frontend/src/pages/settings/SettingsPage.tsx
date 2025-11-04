import React from 'react';
import { useNavigate } from 'react-router-dom';
import * as S from './SettingsPage.styles';

export const SettingsPage: React.FC = () => {
  const navigate = useNavigate();
  const user = localStorage.getItem('user');
  const userData = user ? JSON.parse(user) : null;

  return (
    <S.Container>
      <S.Title>Settings</S.Title>

      {userData && (
        <S.AccountInfo>
          <S.SectionTitle>Account Info</S.SectionTitle>
          <p><strong>Phone:</strong> {userData.phoneNumber}</p>
          {userData.username && <p><strong>Username:</strong> @{userData.username}</p>}
          <p><strong>Display Name:</strong> {userData.displayName}</p>
        </S.AccountInfo>
      )}

      <div>
        <S.SectionTitle>Security</S.SectionTitle>

        <S.SettingsItem onClick={() => navigate('/settings/sessions')}>
          <S.ItemTitle>Active Sessions</S.ItemTitle>
          <S.ItemDescription>Manage devices where you're logged in</S.ItemDescription>
        </S.SettingsItem>

        <S.SettingsItem onClick={() => navigate('/settings/2fa')}>
          <S.ItemTitle>Two-Factor Authentication</S.ItemTitle>
          <S.ItemDescription>Add extra security to your account</S.ItemDescription>
        </S.SettingsItem>

        <S.SettingsItem onClick={() => navigate('/contacts')}>
          <S.ItemTitle>Contacts</S.ItemTitle>
          <S.ItemDescription>View and manage your contacts</S.ItemDescription>
        </S.SettingsItem>
      </div>

      <S.BackButton onClick={() => navigate('/')}>
        Back to Home
      </S.BackButton>
    </S.Container>
  );
};
