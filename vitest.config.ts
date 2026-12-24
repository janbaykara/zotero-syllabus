import { defineConfig } from "vitest/config";

// Plain-Node unit tests for workspace packages. Zotero integration tests stay
// in test/ and packages/*/test (Mocha inside Zotero via `pnpm test`).
export default defineConfig({
  test: {
    include: ["packages/*/test-unit/**/*.test.ts"],
    environment: "node",
    restoreMocks: true,
  },
});
