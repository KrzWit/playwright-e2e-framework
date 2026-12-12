import 'dotenv/config';
import { z } from 'zod';

/**
 * Validated runtime configuration. Fails fast with a readable message
 * instead of letting a typo in .env surface as a flaky test.
 */
const EnvSchema = z.object({
  UI_BASE_URL: z.string().url().default('https://www.saucedemo.com'),
  API_BASE_URL: z.string().url().default('https://restful-booker.herokuapp.com'),
  UI_USERNAME: z.string().min(1).default('standard_user'),
  UI_PASSWORD: z.string().min(1).default('secret_sauce'),
  API_USERNAME: z.string().min(1).default('admin'),
  API_PASSWORD: z.string().min(1).default('password123'),
});

const parsed = EnvSchema.safeParse(process.env);
if (!parsed.success) {
  throw new Error(`Invalid environment configuration:\n${parsed.error.toString()}`);
}

export const env = parsed.data;
