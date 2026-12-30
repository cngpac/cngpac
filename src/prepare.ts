// Import single functions: the full "semver" entry has circular requires that
// crash at load time once bundled into dist/
import inc from "semver/functions/inc.js";
import prerelease from "semver/functions/prerelease.js";
import valid from "semver/functions/valid.js";
import { readPkg } from "./pkg";
import type {
  BumpType,
  Changenote,
  ChangenoteCommit,
  PkgFileAbsPath,
  VersionBump,
} from "./types";

const BUMP_PRIORITY: Record<BumpType, number> = {
  major: 3,
  minor: 2,
  patch: 1,
};

/** Get the highest priority bump from a list */
function highestBump(bumps: BumpType[]): BumpType {
  let max: BumpType = "patch";
  for (const b of bumps) {
    if (BUMP_PRIORITY[b] > BUMP_PRIORITY[max]) {
      max = b;
    }
  }
  return max;
}

/** Calculate version bump from changenotes */
export async function calculateVersionBump(
  pkgFilePath: PkgFileAbsPath,
  changenotes: (Changenote & { commit?: ChangenoteCommit })[],
  rootDir: string,
  releaseConfig?:
    | { type: "release" }
    | {
        type: "prerelease" | "prepatch" | "preminor" | "premajor";
        tag: string;
      },
): Promise<VersionBump> {
  const pkgJson = readPkg(pkgFilePath, rootDir);
  const currentVersion = pkgJson.version;
  const packageName = pkgJson.name;

  if (!currentVersion || !valid(currentVersion)) {
    throw new Error(
      `Package "${packageName}" has invalid version: ${currentVersion}`,
    );
  }

  const bumps = new Set<BumpType>();
  for (const cn of changenotes) {
    bumps.add(cn.meta.bump);
  }
  const bump = highestBump(Array.from(bumps));

  let newVersion: string | null;

  if (releaseConfig?.type === "prerelease") {
    const tag = releaseConfig.tag;
    const pre = prerelease(currentVersion);
    // If already a prerelease with the same tag, just increment the prerelease number
    if (pre && pre[0] === tag) {
      newVersion = inc(currentVersion, "prerelease", tag);
    } else {
      newVersion = inc(currentVersion, `pre${bump}`, tag);
    }
  } else if (
    releaseConfig?.type === "prepatch" ||
    releaseConfig?.type === "preminor" ||
    releaseConfig?.type === "premajor"
  ) {
    newVersion = inc(currentVersion, releaseConfig.type, releaseConfig.tag);
  } else {
    newVersion = inc(currentVersion, bump);
  }

  if (!newVersion) {
    throw new Error(
      `Failed to increment version ${currentVersion} with bump ${bump}`,
    );
  }

  return {
    packageName,
    currentVersion,
    newVersion,
    bump,
  };
}
