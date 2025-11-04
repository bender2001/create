export const PHONE_REGEX = /^\+[1-9]\d{1,14}$/;
export const USERNAME_REGEX = /^[a-zA-Z0-9_]{5,32}$/;
export const CODE_REGEX = /^\d{6}$/;

export const validatePhoneNumber = (phone: string): boolean => {
  return PHONE_REGEX.test(phone);
};

export const validateUsername = (username: string): boolean => {
  return USERNAME_REGEX.test(username);
};

export const validateVerificationCode = (code: string): boolean => {
  return CODE_REGEX.test(code);
};
