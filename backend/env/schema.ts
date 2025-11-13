import { z } from "zod";

/**
 * Environment variable schema for PayloadCMS backend
 * Validates all required environment variables at runtime
 */
export const envSchema = z.object({
  // Database
  DATABASE_URI: z.string().url().describe("PostgreSQL connection string"),
  // Payload Configuration
  PAYLOAD_SECRET: z.string().min(32).describe("Secret key for Payload encryption"),
  PAYLOAD_PUBLIC_URL: z.string().url().describe("Public URL where backend is accessible"),
  // S3 Storage Configuration
  S3_BUCKET: z.string().describe("S3 bucket name for media storage"),
  S3_REGION: z.string().describe("S3 region (e.g., eu-west-1, us-east-1)"),
  S3_KEY: z.string().describe("S3 access key ID"),
  S3_SECRET: z.string().describe("S3 secret access key"),
  // Optional configurations
  PORT: z.string().optional().default("3000"),
  NODE_ENV: z.enum(["development", "production", "test"]).optional().default("development"),
});

export type Env = z.infer<typeof envSchema>;

/**
 * Validates and parses environment variables
 * Throws an error if validation fails
 */
export function validateEnv(): Env {
  const parsed = envSchema.safeParse(process.env);
  if (!parsed.success) {
    console.error("❌ Invalid environment variables:");
    console.error(parsed.error.flatten().fieldErrors);
    throw new Error("Invalid environment configuration");
  }
  return parsed.data;
}
