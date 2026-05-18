export const CONSTANTS = {
  LOGGER: {
    LEVELS: {
      error: 0,
      warn: 1,
      info: 2,
      debug: 3,
    },
    COLORS: {
      error: 'red',
      warn: 'yellow',
      info: 'green',
      debug: 'blue',
    },
  },
  TOKEN_CONFIG: {
    /** Maximum token length (prevents memory exhaustion on invalid input) */
    MAX_TOKEN_LENGTH: 1024,
    /** Minimum token length (prevents degenerate tokens) */
    MIN_TOKEN_LENGTH: 10,
    /** Maximum cleanup batch size to prevent long-running queries */
    MAX_CLEANUP_BATCH: 10000,
    /** Cleanup timeout in milliseconds */
    CLEANUP_TIMEOUT: 30000,
  },
  JWT_SECURITY_CONFIG: {
    /** Minimum allowed bcrypt salt rounds (impacts security) */
    MIN_SALT_ROUNDS: 10,
    /** Maximum allowed bcrypt salt rounds (impacts performance) */
    MAX_SALT_ROUNDS: 15,
    /** Default bcrypt salt rounds (industry standard for password hashing) */
    DEFAULT_SALT_ROUNDS: 12,
    /** SHA256 hash output length for timing-safe comparison */
    HASH_LENGTH: 64,
  },
  OTP_CONFIG: {
    /** Minimum OTP length in digits */
    MIN_LENGTH: 4,
    /** Maximum OTP length in digits */
    MAX_LENGTH: 8,
    /** Minimum expiry time in minutes */
    MIN_EXPIRY: 1,
    /** Maximum expiry time in hours (converted to minutes) */
    MAX_EXPIRY_HOURS: 24,
    /** All possible digit characters for OTP */
    DIGIT_CHARS: '0123456789',
  },
} as const;
