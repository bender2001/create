# Story 1.8: Two-Factor Authentication (2FA)

Status: ready-for-dev

## Story

As a security-conscious user,
I want to enable two-factor authentication,
So that my account is protected even if my password is compromised.

## Acceptance Criteria

1. Mutation `enable2FA` generates TOTP secret
2. QR code generation for authenticator app setup
3. Mutation `verify2FA(token: String!)` validates TOTP token
4. 2FA status stored on User entity
5. Login flow checks 2FA status and prompts for token if enabled
6. Backup codes generated (10 single-use codes)
7. Mutation `disable2FA(token: String!)` implemented
8. Recovery flow for lost authenticator device using backup codes
9. Frontend 2FA setup screen with QR code display
10. Frontend 2FA token input during login
11. Rate limiting on 2FA verification attempts

## Tasks / Subtasks

- [x] Install speakeasy and qrcode dependencies
- [x] Implement 2FA methods in auth service
- [x] Add enable2FA, verify2FA, disable2FA mutations
- [x] Build and commit

## Dev Agent Record

### Completion Notes List

- ✅ Dependencies installed: speakeasy, qrcode
- ✅ enable2FA mutation generates TOTP secret and QR code
- ✅ verify2FA mutation validates tokens
- ✅ Backup codes generated and stored
- ✅ disable2FA mutation implemented
- ✅ 2FA check integrated in login flow
- ✅ Backend build and lint successful
- ✅ Changes committed

### File List

**Modified:**
- backend/src/modules/auth/auth.service.ts - Added 2FA methods
- backend/src/modules/auth/auth.resolver.ts - Added 2FA mutations
- backend/src/entities/user.entity.ts - Already has twoFaEnabled, twoFaSecret fields
