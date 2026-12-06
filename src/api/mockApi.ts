type OtpRecord = {
  otp: string;
  expiresAt: number;
  attempts: number;
  windowStartedAt: number;
};

const otpStorage: Record<string, OtpRecord> = {};

// Demo-only code. A real application must generate and verify OTPs on a server.
const DEMO_OTP = '123456';
const OTP_TTL_MS = 60_000;
const RATE_LIMIT_WINDOW_MS = 60_000;
const MAX_SEND_ATTEMPTS = 3;

export const sendOtp = async (identifier: string) => {
  const now = Date.now();
  const existing = otpStorage[identifier];

  const isWithinRateLimitWindow =
    !!existing && now - existing.windowStartedAt < RATE_LIMIT_WINDOW_MS;

  if (isWithinRateLimitWindow && existing.attempts >= MAX_SEND_ATTEMPTS) {
    throw new Error('Too many OTP requests. Try again later.');
  }

  const windowStartedAt = isWithinRateLimitWindow
    ? existing.windowStartedAt
    : now;

  const attempts = isWithinRateLimitWindow
    ? existing.attempts + 1
    : 1;

  otpStorage[identifier] = {
    otp: DEMO_OTP,
    expiresAt: now + OTP_TTL_MS,
    attempts,
    windowStartedAt,
  };

  return { success: true };
};

export const verifyOtp = async (identifier: string, otp: string) => {
  const data = otpStorage[identifier];

  if (!data) {
    throw new Error('No OTP found. Please request again.');
  }

  if (Date.now() > data.expiresAt) {
    delete otpStorage[identifier];
    throw new Error('OTP expired. Please request a new one.');
  }

  if (data.otp !== otp) {
    throw new Error('Invalid OTP. Please try again.');
  }

  delete otpStorage[identifier];

  return {
    token: 'mock_token_123',
    user: { id: 1, name: 'Demo User', email: identifier },
  };
};
