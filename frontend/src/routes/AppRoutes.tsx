import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { HomePage } from '../pages/HomePage';
import { RegisterPage } from '../pages/auth/RegisterPage';
import { VerifyPage } from '../pages/auth/VerifyPage';
import { ProfileSetupPage } from '../pages/auth/ProfileSetupPage';
import { SettingsPage } from '../pages/settings/SettingsPage';
import { SessionsPage } from '../pages/settings/SessionsPage';
import { TwoFactorPage } from '../pages/settings/TwoFactorPage';
import { ContactsPage } from '../pages/contacts/ContactsPage';
import { PrivateRoute } from './PrivateRoute';

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<HomePage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/verify" element={<VerifyPage />} />

      {/* Protected routes */}
      <Route
        path="/profile-setup"
        element={
          <PrivateRoute>
            <ProfileSetupPage />
          </PrivateRoute>
        }
      />
      <Route
        path="/settings"
        element={
          <PrivateRoute>
            <SettingsPage />
          </PrivateRoute>
        }
      />
      <Route
        path="/settings/sessions"
        element={
          <PrivateRoute>
            <SessionsPage />
          </PrivateRoute>
        }
      />
      <Route
        path="/settings/2fa"
        element={
          <PrivateRoute>
            <TwoFactorPage />
          </PrivateRoute>
        }
      />
      <Route
        path="/contacts"
        element={
          <PrivateRoute>
            <ContactsPage />
          </PrivateRoute>
        }
      />
    </Routes>
  );
};
