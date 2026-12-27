/** Accepts short codes (112) and international numbers (+212 5 22 00 00 00). */
export const isValidPhone = (value: string) =>
  /^\+?[\d\s()-]+$/.test(value.trim()) && /^\d{2,15}$/.test(value.replace(/\D/g, ''));

const dialable = (value: string) => value.replace(/[^\d+]/g, '');

export const telLink = (value: string) => `tel:${dialable(value)}`;

/** Opens the phone's messaging app with a draft. It does not send anything. */
export const smsLink = (value: string, body: string) =>
  `sms:${dialable(value)}?body=${encodeURIComponent(body)}`;
