import { defineConfig, devices } from "@playwright/test";

const port = process.env.PLAYWRIGHT_PORT ?? "3100";

// Tests the production build, so run `pnpm build` first.
export default defineConfig({
  testDir: "./tests/e2e",
  outputDir: "../tmp/playwright",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  reporter: "list",
  use: {
    ...devices["Desktop Chrome"],
    baseURL: `http://127.0.0.1:${port}`,
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
  },
  webServer: {
    command: "node .output/server/index.mjs",
    env: { PORT: port, HOST: "127.0.0.1", APP_DATA_DIR: "../tmp/playwright-data" },
    url: `http://127.0.0.1:${port}`,
  },
});
