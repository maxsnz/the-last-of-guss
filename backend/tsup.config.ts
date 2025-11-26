import { defineConfig } from "tsup";
import { resolve } from "path";

export default defineConfig({
  entry: ["backend/src/main.ts"],
  outDir: "dist/backend",
  splitting: false,
  clean: true,
  sourcemap: true,
  format: ["cjs"],
  target: "node22",
  minify: false,
  dts: false,
  skipNodeModulesBundle: true,
  tsconfig: "backend/tsconfig.json",
  esbuildOptions(options) {
    options.alias = {
      "@": resolve(__dirname, "./src"),
    };
  },
});
