import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { playwright } from '@vitest/browser-playwright'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": "/src",
    },
  },
  test: {
    testTimeout: 5000,
    include: [
      "src/components/admin/**/*.spec.{ts,tsx}",
      "src/components/rich-text-input/**/*.spec.{ts,tsx}",
      "src/{hooks,lib,stories}/**/*.spec.{ts,tsx}",
      "src/demo-mail/**/*.spec.{ts,tsx}",
    ],
    browser: {
      enabled: true,
      // Pin the browser locale so that tests relying on Intl (currency and
      // date formatting) behave the same whatever the developer machine language
      provider: playwright({ contextOptions: { locale: "en-US" } }),
      instances: [
        {
          browser: "chromium",
          viewport: {
            width: 1920,
            height: 1080,
          },
        },
      ],
    },
    globalSetup: "./vitest.global-setup.ts",
    setupFiles: ["./vitest.setup.ts"],
  },
});
