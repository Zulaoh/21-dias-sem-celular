import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "testes",
  testMatch: "*.spec.js",
  forbidOnly: Boolean(process.env.CI),
  reporter: "list",
  use: { locale: "pt-BR", reducedMotion: "reduce" },
  projects: ["chromium", "firefox", "webkit"].map((browserName) => ({ name: browserName, use: { browserName } })),
});
