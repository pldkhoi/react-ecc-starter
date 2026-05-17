type AppEnv = {
  appName: string;
  apiUrl: string;
  useMocks: boolean;
  isDev: boolean;
  isProd: boolean;
};

function required(key: string, value: string | undefined): string {
  if (value === undefined || value === '') {
    throw new Error(
      `Missing required env var: ${key}. Add it to .env.local (see .env.example for the schema).`,
    );
  }
  return value;
}

function bool(value: string | undefined, fallback: boolean): boolean {
  if (value === undefined) return fallback;
  return value === 'true' || value === '1';
}

export const env: AppEnv = {
  appName: required('VITE_APP_NAME', import.meta.env.VITE_APP_NAME),
  apiUrl: required('VITE_API_URL', import.meta.env.VITE_API_URL),
  useMocks: bool(import.meta.env.VITE_USE_MOCKS, import.meta.env.DEV),
  isDev: import.meta.env.DEV,
  isProd: import.meta.env.PROD,
};
