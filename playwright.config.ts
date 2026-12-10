import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  timeout: 30_000,
  use: {
    baseURL: "http://127.0.0.1:3000",
    headless: true,
  },
  projects: [
    {
      name: "chromium",
      use: { browserName: "chromium" },
    },
  ],
  webServer: {
    command: "bun run dev --hostname 127.0.0.1 --port 3000",
    port: 3000,
    reuseExistingServer: false,
    env: {
      NEXT_PUBLIC_DEMO: "true",
    },
  },
});
