/**
 * analytics.ts
 * External SDK: AsyncStorage (persistent log) + NetInfo (network enrichment)
 *
 * Why AsyncStorage + NetInfo?
 *  • AsyncStorage: simple key-value persistence; event log survives restarts
 *  • NetInfo: enriches each event with live network state for session logging
 *
 * All logEvent calls are fire-and-forget — analytics never blocks the UI.
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform }  from 'react-native';
import type { AnalyticsEvent, AnalyticsPayload } from '../types/auth';

const ANALYTICS_KEY = 'analytics_log';

interface LogEntry extends AnalyticsPayload {
  isConnected:    boolean | null;
  connectionType: string;
  loggedAt:       string;
}

let initialised = false;

export const initAnalytics = async (): Promise<void> => {
  if (initialised) return;
  try {
    const existing = await AsyncStorage.getItem(ANALYTICS_KEY);
    if (existing === null) {
      await AsyncStorage.setItem(ANALYTICS_KEY, JSON.stringify([]));
    }
    initialised = true;
    console.log('[Analytics] Initialised');
  } catch (err) {
    console.warn('[Analytics] Init failed:', err);
  }
};

// Web-safe network state — uses navigator.onLine on web, NetInfo on native
const getNetworkState = async (): Promise<{ isConnected: boolean | null; type: string }> => {
  if (Platform.OS === 'web') {
    return {
      isConnected: typeof navigator !== 'undefined' ? navigator.onLine : true,
      type: 'web',
    };
  }
  try {
    const NetInfo = await import('@react-native-community/netinfo');
    const state   = await NetInfo.default.fetch();
    return { isConnected: state.isConnected, type: state.type };
  } catch {
    return { isConnected: null, type: 'unknown' };
  }
};

export const logEvent = (
  event:    AnalyticsEvent,
  email?:   string,
  metadata?: Record<string, string | number | boolean>,
): void => {
  void (async () => {
    try {
      const net = await getNetworkState();
      const entry: LogEntry = {
        event,
        email,
        timestamp:      Date.now(),
        metadata,
        isConnected:    net.isConnected,
        connectionType: net.type,
        loggedAt:       new Date().toISOString(),
      };
      const raw      = await AsyncStorage.getItem(ANALYTICS_KEY);
      const existing = raw ? (JSON.parse(raw) as LogEntry[]) : [];
      existing.push(entry);
      await AsyncStorage.setItem(ANALYTICS_KEY, JSON.stringify(existing));
      console.log(`[Analytics] ${event}`, { email, network: net.type, ...metadata });
    } catch (err) {
      console.warn('[Analytics] logEvent failed:', err);
    }
  })();
};

export const analytics = {
  otpGenerated:          (email: string) => logEvent('otp_generated',          email, { action: 'generate' }),
  otpValidationSuccess:  (email: string) => logEvent('otp_validation_success',  email),
  otpValidationFailure:  (email: string, reason: string, attemptsLeft: number) =>
                           logEvent('otp_validation_failure', email, { reason, attemptsLeft }),
  logout:                (email: string, sessionDurationMs: number) =>
                           logEvent('logout', email, { sessionDurationMs }),
  sessionStarted:        (email: string) => logEvent('session_started',   email),
  otpExpired:            (email: string) => logEvent('otp_expired',        email),
  otpMaxAttempts:        (email: string) => logEvent('otp_max_attempts',   email),
};
