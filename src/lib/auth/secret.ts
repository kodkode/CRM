// The secret that signs session cookies. Anyone who knows it can forge a
// login, so production refuses to run without a real one: the old code fell
// back to a string published in this repository.

const MIN_LENGTH = 32;
const DEV_FALLBACK = "dev-only-insecure-secret-change-me-in-prod";

let cached: string | null = null;

/**
 * Returns AUTH_SECRET. In production it must be set to at least 32
 * characters, or this throws. Outside production a fixed fallback keeps
 * `npm run dev` working without setup.
 */
export function getAuthSecret(): string {
  if (cached) return cached;
  const secret = process.env.AUTH_SECRET?.trim();

  if (process.env.NODE_ENV === "production") {
    if (!secret || secret.length < MIN_LENGTH || secret === DEV_FALLBACK) {
      throw new Error(
        `AUTH_SECRET must be set to a random value of at least ${MIN_LENGTH} characters in production. ` +
          "Generate one with: openssl rand -base64 32",
      );
    }
    cached = secret;
    return cached;
  }

  if (!secret) {
    console.warn(
      "[auth] AUTH_SECRET is not set; using the insecure development fallback.",
    );
  }
  cached = secret || DEV_FALLBACK;
  return cached;
}
