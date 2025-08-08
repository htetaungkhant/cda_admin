import { z } from "zod";

const envSchema = z.object({
  // NEXT_PUBLIC_API_URL: z.string().url('Invalid API URL'),
  NEXT_PUBLIC_API_URL: z.string().min(1, "API URL is required"),
  NEXT_PUBLIC_API_KEY: z.string().min(1, "API key is required"),
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
});

function getEnvConfig() {
  try {
    return envSchema.parse({
      NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
      NEXT_PUBLIC_API_KEY: process.env.NEXT_PUBLIC_API_KEY,
      NODE_ENV: process.env.NODE_ENV,
    });
  } catch (error) {
    console.error("Environment configuration error:", error);
    // Fallback for development
    return {
      NEXT_PUBLIC_API_URL: "https://your-api-domain.com",
      NEXT_PUBLIC_API_KEY: "your-api-key-here",
      NODE_ENV: "development" as const,
    };
  }
}

export const env = getEnvConfig();
