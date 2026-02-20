/* eslint-disable node/prefer-global/process */
import type { ZodError } from "zod";
import path from "node:path";
import { config } from "dotenv";
import { expand } from "dotenv-expand";
import { z } from "zod";

expand(
  config({
    path: path.resolve(
      process.cwd(),
      process.env.NODE_ENV === "test" ? ".env.test" : ".env",
    ),
  }),
);

const EnvScheme = z.object({
  NODE_ENV: z.string().default("development"),
  PORT: z.coerce.number().default(8080),
  LOG_LEVEL: z.enum([
    "fatal",
    "error",
    "warn",
    "info",
    "debug",
    "trace",
    "silent",
  ]),
  POSTGRES_USER: z.string().default("postgres"),
  POSTGRES_PASSWORD: z.string().default("postgres"),
  POSTGRES_DB: z.string().default("mydb"),
});

export type EnvType = z.infer<typeof EnvScheme>;

const result = EnvScheme.safeParse(process.env);

if (!result.success) {
  const error: ZodError = result.error;
  console.error("❌ Invalid env");
  console.error(error.flatten());
  console.error(error.stack);
  // fail fast

  process.exit(1);
}

// From here on, TS knows result is { success: true; data: EnvType }
export const env: EnvType = result.data;
export default env;
