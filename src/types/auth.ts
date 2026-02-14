// ─── OTP ─────────────────────────────────────────────────────────────────────

/**
 * One OTP record per email address.
 * Stored in a plain object (Record) so look-up is O(1).
 */
export interface OTPRecord {
  code:        string;   // 6-digit string e.g. "847291"
  generatedAt: number;   // Unix ms — audit trail
  expiresAt:   number;   // Unix ms — compared with Date.now() at verify time
  attempts:    number;   // incremented on each wrong guess; locked at 3
  consumed:    boolean;  // true after a successful verify (prevents replay)
}

export type OTPStore = Record<string, OTPRecord>; // email → OTPRecord

export type OTPValidationStatus =
  | 'success'
  | 'invalid'
  | 'expired'
  | 'max_attempts'
  | 'not_found';

export interface OTPValidationResult {
  status:             OTPValidationStatus;
  message:            string;
  remainingAttempts?: number;
}

// ─── Session ──────────────────────────────────────────────────────────────────

export interface Session {
  email:     string;
  startTime: number; // Unix ms
}

// ─── Navigation ───────────────────────────────────────────────────────────────

export type RootStackParamList = {
  Login:   undefined;
  Otp:     { email: string };
  Session: { email: string; sessionStart: number };
};

// ─── Analytics ───────────────────────────────────────────────────────────────

export type AnalyticsEvent =
  | 'otp_generated'
  | 'otp_validation_success'
  | 'otp_validation_failure'
  | 'logout'
  | 'session_started'
  | 'otp_expired'
  | 'otp_max_attempts';

export interface AnalyticsPayload {
  event:      AnalyticsEvent;
  email?:     string;
  timestamp:  number;
  metadata?:  Record<string, string | number | boolean>;
}
