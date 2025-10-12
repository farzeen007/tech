export interface IConfig {
  apiBaseUrl: string;
  googleTagManager: string;
}

const prodConfig: IConfig = {
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || "",
  googleTagManager: process.env.NEXT_PUBLIC_GTM_ID || "",
};

const devConfig: IConfig = {
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || "",
  googleTagManager: process.env.NEXT_PUBLIC_GTM_ID || "",
};

const config = process.env.NODE_ENV == "production" ? prodConfig : devConfig;
export { config };
