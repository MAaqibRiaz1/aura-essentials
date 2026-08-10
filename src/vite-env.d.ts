/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GOOGLE_SHEETS_WEBHOOK_URL: string;
  readonly VITE_ADMIN_PASSCODE: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
