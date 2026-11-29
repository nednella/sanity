type Config = {
  apiUrl: string;
  isProduction: boolean;
};

export const config: Config = {
  apiUrl: required("VITE_API_URL"),
  isProduction: import.meta.env.PROD
};

function required(name: keyof ImportMetaEnv): string {
  const value: unknown = import.meta.env[name];
  if (typeof value !== "string" || value === "") throw new Error(`missing environment variable: ${name}`);
  return value;
}
