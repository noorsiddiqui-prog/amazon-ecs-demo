export function getRequiredEnv(name) {
  const value = process.env[name];

  if (!value) {
    throw new Error(
      `Missing required environment variable: ${name}. ` +
        'For local development, create a .env file from .env.example.'
    );
  }

  return value;
}
