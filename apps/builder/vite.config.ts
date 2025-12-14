import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@landing/ui/client": path.resolve(__dirname, "../../packages/ui/dist/client.mjs"),
      "@landing/ui/server": path.resolve(__dirname, "../../packages/ui/dist/server.mjs"),
      "@landing/ui": path.resolve(__dirname, "../../packages/ui/dist/client.mjs"),
    },
  },
  optimizeDeps: {
    include: ["@landing/ui/client", "@landing/ui/server"],
  },
});
