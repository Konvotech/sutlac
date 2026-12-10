import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";

export default defineConfig({
  resolve: {
    // Tests run against source, so the icon package does not need to be built first.
    alias: [
      {
        find: /^@konvotech\/sutlac-icons$/,
        replacement: fileURLToPath(new URL("./packages/icons/src/index.ts", import.meta.url)),
      },
      {
        find: /^@konvotech\/sutlac-icons\/brands$/,
        replacement: fileURLToPath(
          new URL("./packages/icons/src/brands/index.ts", import.meta.url),
        ),
      },
    ],
  },
  test: {
    include: ["packages/**/*.test.ts", "packages/**/*.test.tsx", "scripts/**/*.test.ts"],
    exclude: ["**/node_modules/**", "**/dist/**"],
  },
});
