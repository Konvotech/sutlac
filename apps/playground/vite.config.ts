import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// The playground resolves @konvotech/sutlac and @konvotech/sutlac-icons like any consumer app:
// through node_modules, package exports and the built `dist` output. Run `npm run build` at the
// repository root first.
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
