export const CONTACT_LIMITS = {
  name: 100,
  email: 254,
  phone: 30,
  subject: 150,
  message: 5000,
} as const;

export const CONTACT_EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const CONTACT_PHONE_REGEX = /^[+\d\s().-]{7,30}$/;
export const CONTACT_ALLOWED_OFFICES = ['Singapore', 'Sri Lanka'] as const;
