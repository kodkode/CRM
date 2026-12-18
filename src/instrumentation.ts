// Runs once when the server starts, before it handles any request. Checking the
// session secret here makes a production server without AUTH_SECRET fail at
// startup instead of on the first sign-in.
export async function register(): Promise<void> {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { getAuthSecret } = await import("./lib/auth/secret");
    getAuthSecret();
  }
}
