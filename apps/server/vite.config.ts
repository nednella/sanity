import { defineConfig } from "vite-plus";

export default defineConfig({
  build: {
    sourcemap: true,
    ssr: "src/index.ts",
    target: "node26"
  },
  resolve: {
    tsconfigPaths: true
  }
});
