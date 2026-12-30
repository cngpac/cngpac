// Checks that the built package loads: the CLI and every entry point in
// package.json "exports". Tests run against src/, so they miss bundling errors.
import { execFileSync } from "node:child_process";
import pkg from "../package.json" with { type: "json" };

execFileSync(process.execPath, [pkg.bin.cngpac, "--version"], {
  cwd: new URL("..", import.meta.url),
  stdio: "inherit",
});

for (const [entry, file] of Object.entries(pkg.exports)) {
  if (!file.endsWith(".mjs")) continue;
  const id = entry.replace(".", pkg.name);
  await import(id);
  console.log(`✔ ${id}`);
}
