import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import { theme } from './theme/theme';
import { AuthProvider } from './contexts/AuthContext';
import { HomePage } from './pages/HomePage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { VerifyPage } from './pages/auth/VerifyPage';
import { ProfileSetupPage } from './pages/auth/ProfileSetupPage';
import { SettingsPage } from './pages/settings/SettingsPage';
import { SessionsPage } from './pages/settings/SessionsPage';
import { TwoFactorPage } from './pages/settings/TwoFactorPage';
import { ContactsPage } from './pages/contacts/ContactsPage';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/verify" element={<VerifyPage />} />
            <Route path="/profile-setup" element={<ProfileSetupPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/settings/sessions" element={<SessionsPage />} />
            <Route path="/settings/2fa" element={<TwoFactorPage />} />
            <Route path="/contacts" element={<ContactsPage />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
