/**
 * otpManager.ts
 * All OTP business logic — completely isolated from UI.
 *
 * Rules:
 *  • 6-digit numeric OTP via crypto.getRandomValues (CSPRNG)
 *  • Expires after exactly 60 seconds (timestamp-based, not counter)
 *  • Max 3 wrong attempts before lock
 *  • Resend overwrites record and resets attempts
 *  • Per-email isolation: Record<email, OTPRecord>
 */

import type { OTPRecord, OTPStore, OTPValidationResult } from '../types/auth';

export const OTP_LENGTH       = 6;
export const OTP_EXPIRY_MS    = 60_000;
export const OTP_MAX_ATTEMPTS = 3;

// Module-level store — encapsulated here, never exported directly
const otpStore: OTPStore = {};

const normalise = (email: string): string => email.trim().toLowerCase();

const generateSecureCode = (): string => {
  const bytes = new Uint8Array(4);
  // Works in React Native (Hermes) and modern browsers
  (globalThis.crypto ?? (global as Record<string, unknown>)['crypto'] as Crypto)
    .getRandomValues(bytes);
  const val = (
    ((bytes[0]! << 24) | (bytes[1]! << 16) | (bytes[2]! << 8) | bytes[3]!) >>> 0
  );
  return String(100_000 + (val % 900_000));
};

export const generateOTP = (email: string): string => {
  const key  = normalise(email);
  const code = generateSecureCode();
  const now  = Date.now();
  otpStore[key] = {
    code,
    generatedAt: now,
    expiresAt:   now + OTP_EXPIRY_MS,
    attempts:    0,
    consumed:    false,
  };
  return code;
};

export const validateOTP = (email: string, submitted: string): OTPValidationResult => {
  const key    = normalise(email);
  const record = otpStore[key];

  if (!record || record.consumed) {
    return { status: 'not_found', message: 'No active OTP found. Please request a new one.' };
  }
  if (Date.now() > record.expiresAt) {
    return { status: 'expired', message: 'Your OTP has expired. Please request a new one.' };
  }
  if (record.attempts >= OTP_MAX_ATTEMPTS) {
    return { status: 'max_attempts', message: 'Too many incorrect attempts. Please request a new OTP.' };
  }
  if (submitted.trim() !== record.code) {
    record.attempts += 1;
    const remaining = OTP_MAX_ATTEMPTS - record.attempts;
    if (record.attempts >= OTP_MAX_ATTEMPTS) {
      return { status: 'max_attempts', message: 'Too many incorrect attempts. Please request a new OTP.', remainingAttempts: 0 };
    }
    return {
      status:            'invalid',
      message:           `Incorrect OTP. ${remaining} attempt${remaining === 1 ? '' : 's'} remaining.`,
      remainingAttempts: remaining,
    };
  }
  record.consumed = true;
  return { status: 'success', message: 'OTP verified successfully.' };
};

export const getOTPSecondsRemaining = (email: string): number => {
  const record = otpStore[normalise(email)];
  if (!record) return 0;
  return Math.max(0, Math.ceil((record.expiresAt - Date.now()) / 1000));
};

export const clearOTP = (email: string): void => {
  delete otpStore[normalise(email)];
};
