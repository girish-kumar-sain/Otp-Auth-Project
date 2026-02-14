# 🔐 OTP Auth App

Passwordless Email + OTP authentication built with **React Native (Expo)** and **TypeScript**.

**Styling**: Pure `React Native StyleSheet` — zero external CSS libraries.  
**Theme**: White background with contrasting shades of blue (design tokens in `src/styles/theme.ts`).

---

## 🚀 Setup

```bash
# 1. Install dependencies
npm install

# 2. Run on web
npm run web
# Opens at http://localhost:8081

# 3. Run on phone (scan QR with Expo Go app)
npm start

# 4. Run on Android emulator
npm run android

# 5. Run on iOS simulator (Mac only)
npm run ios
```

### Getting the OTP (no backend)

After tapping "Send OTP", check the **Metro terminal** for:
```
[DEV] OTP for you@email.com: 847291
```
Enter that 6-digit code in the app.

---

## 🏗️ Project Structure

```
src/
├── styles/
│   └── theme.ts          ← Design system: Colors, Font, Space, Radius, Shadow
├── types/
│   └── auth.ts           ← All TypeScript interfaces
├── services/
│   ├── otpManager.ts     ← OTP generate / validate / expire logic
│   └── analytics.ts      ← AsyncStorage + NetInfo SDK
├── hooks/
│   ├── useSessionTimer.ts ← Live mm:ss timer (useRef + useMemo)
│   └── useOTP.ts          ← OTP countdown + attempt tracking
├── components/
│   └── index.tsx          ← Button, Input, Card, OTPBox, InfoRow…
└── screens/
    ├── LoginScreen.tsx
    ├── OtpScreen.tsx
    └── SessionScreen.tsx
```

---

## 🎨 Design System (`src/styles/theme.ts`)

Single file exports all design tokens — the "CSS variables" equivalent:

| Token group | Examples |
|---|---|
| `Colors`  | `blue600` (#2563eb CTA), `blue50` (backgrounds), `blue900` (headings) |
| `Font`    | sizes xs–hero, weights regular–extrabold |
| `Space`   | 4px grid (Space[1]=4, Space[4]=16, Space[6]=24) |
| `Radius`  | sm=8, lg=16, 2xl=24, full=999 |
| `Shadow`  | sm, md, lg, blue — cross-platform shadow objects |

All `StyleSheet.create()` calls in every file import from here. Change a token once, updates everywhere.

---

## 🧠 OTP Logic

- **Generation**: `crypto.getRandomValues()` — CSPRNG, not `Math.random()`
- **Expiry**: `expiresAt = Date.now() + 60_000` — timestamp-based, drift-proof
- **Attempts**: counter in `OTPRecord`, locked at 3
- **Per-email isolation**: `Record<string, OTPRecord>` — O(1) lookup
- **Resend**: overwrites record entirely, resets attempts to 0

---

## 📡 External SDK

| SDK | Purpose |
|---|---|
| `@react-native-async-storage/async-storage` | Persist event log across restarts |
| `@react-native-community/netinfo` | Enrich log entries with network state |

Events logged: `otp_generated`, `otp_validation_success`, `otp_validation_failure`, `logout`, `session_started`, `otp_expired`, `otp_max_attempts`.

---

## ✅ Requirements Checklist

- [x] Email + OTP login flow
- [x] 6-digit OTP, 60s expiry, max 3 attempts
- [x] Resend invalidates old OTP + resets attempts
- [x] Per-email OTP storage
- [x] Session screen: start time, live mm:ss timer, logout
- [x] Timer does NOT reset on re-render (useRef)
- [x] Timer drift-proof across background/foreground (Date.now() diff)
- [x] Timer cleaned up on unmount (useEffect return)
- [x] External SDK: AsyncStorage + NetInfo
- [x] All 7 analytics events logged
- [x] No NativeWind / Tailwind — pure StyleSheet CSS
- [x] TypeScript throughout, functional components, hooks only
- [x] No global mutable variables, no setInterval leaks, no logic in JSX
