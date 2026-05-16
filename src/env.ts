type AppEnv = {
  appName: string;
  apiUrl: string;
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

export const env: AppEnv = {
  appName: required('VITE_APP_NAME', import.meta.env.VITE_APP_NAME),
  apiUrl: required('VITE_API_URL', import.meta.env.VITE_API_URL),
  isDev: import.meta.env.DEV,
  isProd: import.meta.env.PROD,
};
