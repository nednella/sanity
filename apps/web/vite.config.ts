import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import { defineConfig, lazyPlugins } from "vite-plus";

export default defineConfig({
  plugins: lazyPlugins(() => [
    tanstackRouter({
      target: "react",
      routeToken: "_layout",
      autoCodeSplitting: true
    }),
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss()
  ]),
  resolve: {
    alias: {
      "@config": new URL("config.ts", import.meta.url).pathname,
      "@": new URL("src", import.meta.url).pathname
    }
  }
});
