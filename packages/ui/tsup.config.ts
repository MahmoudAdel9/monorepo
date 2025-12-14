import { defineConfig } from "tsup";

export default defineConfig({
  entry: {
    client: "src/client.ts",
    server: "src/server.ts",
  },
  format: ["cjs", "esm"],
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: true,
  external: ["react", "react-dom"],
  async onSuccess() {
    // Add "use client" directive to client bundles after build
    const fs = await import("fs/promises");
    const clientFiles = ["dist/client.js", "dist/client.mjs"];
    for (const file of clientFiles) {
      try {
        const content = await fs.readFile(file, "utf-8");
        if (!content.startsWith('"use client"')) {
          await fs.writeFile(file, `"use client";\n${content}`);
        }
      } catch {
        // File might not exist yet
      }
    }
  },
});
