import { cp, glob, readFile, rm, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import {
  createChangelogGenerator,
  createChangelogSaver,
  createFormatter,
  createGitHubReleaser,
  createNpmPublisher,
  type DirtyFileAbsPath,
  defineConfig,
} from "cngpac";

export default defineConfig({
  package: "package.json",
  repository: {
    owner: "cngpac",
    name: "cngpac",
  },
  build: { script: "build" },
  changelog: {
    generator: createChangelogGenerator({
      githubToken: process.env.GITHUB_TOKEN!,
    }),
    saver: createChangelogSaver({
      filepath: "website/changelogs/v{version}.md",
    }),
  },
  preStage: [
    async ({ configDir, versionBump }) => {
      const src = join(configDir, "website/docs");
      const dest = join(configDir, "website/versioned_docs/version-latest");

      await rm(dest, { recursive: true, force: true });
      await cp(src, dest, { recursive: true, force: true });

      const versionsInfoPath = join(configDir, "website/versionsInfo.json");
      const versionsInfo = JSON.parse(
        await readFile(versionsInfoPath, "utf-8"),
      );
      versionsInfo.latest.label = `Latest - ${versionBump.newVersion}`;
      await writeFile(versionsInfoPath, JSON.stringify(versionsInfo, null, 2));

      const files = await listFiles(dest);
      return [...files, versionsInfoPath] as DirtyFileAbsPath[];
    },
  ],
  formatters: [
    createFormatter({ extensions: ["json"], command: "biome format --write" }),
    createFormatter({ extensions: ["md"], command: "oxfmt" }),
  ],
  publishers: [
    createNpmPublisher({
      provenance: true,
    }),
  ],
  releasers: [
    createGitHubReleaser({
      token: process.env.GITHUB_TOKEN!,
    }),
  ],
});

async function listFiles(dir: string): Promise<string[]> {
  const files: string[] = [];
  for await (const entry of glob("**/*", { cwd: dir, withFileTypes: true })) {
    if (!entry.isDirectory()) {
      files.push(resolve(entry.parentPath, entry.name));
    }
  }
  return files;
}
