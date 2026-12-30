import { defineConfig } from "tsdown";
import pkg from "../../package.json" with { type: "json" };

export default defineConfig({
  entry: { bin: "index.ts" },
  outDir: "../../dist",
  format: "esm",
  platform: "node",
  shims: true,
  dts: false,
  clean: false,
  deps: {
    neverBundle: ["cngpac"],
  },
  env: {
    VERSION: pkg.version,
  },
  exports: {
    enabled: false,
    inlinedDependencies: false,
  },
});
