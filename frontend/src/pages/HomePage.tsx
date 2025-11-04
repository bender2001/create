import React from 'react';
import * as S from './HomePage.styles';

export const HomePage: React.FC = () => {
  const user = localStorage.getItem('user');
  const userData = user ? JSON.parse(user) : null;

  return (
    <S.Container>
      <S.Title>Telegram Clone</S.Title>

      {userData ? (
        <div>
          <S.Welcome>Welcome, {userData.displayName || userData.phoneNumber}!</S.Welcome>
          <S.UserInfo>Phone: {userData.phoneNumber}</S.UserInfo>
          {userData.username && <S.UserInfo>Username: @{userData.username}</S.UserInfo>}

          <S.FeatureSection>
            <S.UserInfo>✅ Epic 1 Complete - Authentication System Ready</S.UserInfo>
            <S.UserInfo>Available features:</S.UserInfo>
            <S.FeatureList>
              <li>Phone number registration with SMS verification</li>
              <li>Username system</li>
              <li>Profile management</li>
              <li>Contact discovery</li>
              <li>Multi-device sessions</li>
              <li>Two-factor authentication</li>
            </S.FeatureList>
          </S.FeatureSection>

          <S.ButtonGroup>
            {!userData.username && (
              <S.Link href="/profile-setup" $variant="primary">
                Set Username
              </S.Link>
            )}

            <S.Link href="/contacts" $variant="success">
              View Contacts
            </S.Link>

            <S.Link href="/settings" $variant="secondary">
              Settings
            </S.Link>
          </S.ButtonGroup>

          <S.LogoutButton
            onClick={() => {
              localStorage.clear();
              window.location.href = '/';
            }}
          >
            Logout
          </S.LogoutButton>
        </div>
      ) : (
        <div>
          <S.UserInfo>Open-source messaging platform built with modern technologies</S.UserInfo>
          <S.Link href="/register" $variant="primary">
            Get Started
          </S.Link>
        </div>
      )}
    </S.Container>
  );
};
