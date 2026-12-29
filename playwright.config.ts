import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:8080";
export default defineConfig({
  testIgnore: "**/src/**",
  use: { baseURL },
  webServer: {
    command: "npm run dev -- --host 127.0.0.1 --strictPort",
    url: baseURL,
    reuseExistingServer: !process.env.CI,
  },
});
