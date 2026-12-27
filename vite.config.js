import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { NYAA_PROXY_PATH, NYAA_RSS_URL } from "./src/config/nyaa.js";

const proxy = {
  [NYAA_PROXY_PATH]: {
    target: new URL(NYAA_RSS_URL).origin,
    changeOrigin: true,
    headers: { "User-Agent": "Mozilla/5.0" },
    rewrite: (path) => path.replace(NYAA_PROXY_PATH, "/"),
  },
};

export default defineConfig({
  base: "/nyaa-ui/",
  plugins: [react()],
  server: { port: 3000, proxy },
  preview: { port: 4173, proxy },
  build: { outDir: "build" },
  test: {
    environment: "jsdom",
    setupFiles: "./tests/setup.js",
  },
});
