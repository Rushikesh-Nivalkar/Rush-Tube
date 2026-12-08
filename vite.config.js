import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { readFileSync } from "fs";

const pkg = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf-8"));

export default defineConfig({
  plugins: [react()],
  base: "./",
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version),
  },
  // The dev server only serves src/: never watch the Android project or build
  // output (big .aar files are rewritten there). Polling survives Windows file
  // locks while robocopy copies from the NAS.
  server: {
    watch: {
      ignored: ["**/android/**", "**/releases/**", "**/dist/**", "**/*.apk", "**/*.aar"],
      usePolling: true, interval: 500, binaryInterval: 1500,
    },
  },
  optimizeDeps: { entries: ["index.html"] },
  test: {
    environment: "jsdom",
  },
});
