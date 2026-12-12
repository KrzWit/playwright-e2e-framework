import { env } from '@config/env';

/** SauceDemo's published demo accounts, each with deliberate behaviour. */
export const users = {
  standard: { username: env.UI_USERNAME, password: env.UI_PASSWORD },
  lockedOut: { username: 'locked_out_user', password: env.UI_PASSWORD },
  problem: { username: 'problem_user', password: env.UI_PASSWORD },
  performanceGlitch: { username: 'performance_glitch_user', password: env.UI_PASSWORD },
} as const;
