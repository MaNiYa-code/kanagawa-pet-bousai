import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  retries: 0,
  reporter: "list",
  use: {
    baseURL: "http://localhost:4321",
    trace: "on-first-retry",
  },
  webServer: {
    // astro preview daemonizes itself by default in this Astro version, which
    // causes Playwright's webServer to see the parent process exit immediately
    // ("Process from config.webServer exited early"). `serve` stays in the
    // foreground, which is what Playwright's process management expects.
    command: "npm run build && npx serve dist -l 4321",
    url: "http://localhost:4321",
    reuseExistingServer: true,
    timeout: 60_000,
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"], permissions: ["clipboard-read", "clipboard-write"] },
    },
  ],
});
