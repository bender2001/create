// User types
export interface User {
  id: string;
  phoneNumber: string;
  username?: string;
  displayName: string;
  bio?: string;
  profilePhotoUrl?: string;
  twoFaEnabled?: boolean;
  createdAt?: string;
  lastSeen?: string;
}

// Session types
export interface Session {
  id: string;
  deviceId: string;
  platform: string;
  ipAddress: string;
  userAgent?: string;
  lastActive: string;
  createdAt: string;
  expiresAt?: string;
}

// Contact types
export interface Contact {
  id: string;
  phoneNumber: string;
  username?: string;
  displayName: string;
  profilePhotoUrl?: string;
}

// Auth response types
export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export interface RegisterResponse {
  success: boolean;
  message: string;
}

// Form types
export interface RegisterFormData {
  phoneNumber: string;
}

export interface VerifyFormData {
  code: string;
}

export interface ProfileFormData {
  username: string;
  displayName?: string;
  bio?: string;
}

export interface UpdateProfileFormData {
  displayName?: string;
  bio?: string;
}
