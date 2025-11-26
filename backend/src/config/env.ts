import * as dotenv from "dotenv";

dotenv.config();

interface EnvironmentConfig {
  NODE_ENV: string;
  DATABASE_URL: string;
  BACKEND_PORT: number;
  FRONTEND_PORT: number;
  JWT_SECRET: string;
  COOLDOWN_DURATION: number;
  ROUND_DURATION: number;
}

function validateEnv(): EnvironmentConfig {
  const requiredVars = [
    "DATABASE_URL",
    "JWT_SECRET",
    "COOLDOWN_DURATION",
    "ROUND_DURATION",
  ];

  const missingVars = requiredVars.filter((varName) => !process.env[varName]);

  if (missingVars.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missingVars.join(", ")}`
    );
  }

  return {
    NODE_ENV: process.env.NODE_ENV || "development",
    DATABASE_URL: process.env.DATABASE_URL!,
    BACKEND_PORT: process.env.BACKEND_PORT
      ? parseInt(process.env.BACKEND_PORT)
      : 4000,
    FRONTEND_PORT: process.env.FRONTEND_PORT
      ? parseInt(process.env.FRONTEND_PORT)
      : 5173,
    JWT_SECRET: process.env.JWT_SECRET!,
    COOLDOWN_DURATION: process.env.COOLDOWN_DURATION
      ? parseInt(process.env.COOLDOWN_DURATION)
      : 30,
    ROUND_DURATION: process.env.ROUND_DURATION
      ? parseInt(process.env.ROUND_DURATION)
      : 60,
  };
}

export const env = validateEnv();
export default env;
