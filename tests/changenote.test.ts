import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { readChangenotes } from "../src/changenote";
import { writeChangenoteFile } from "./helpers/fixtures";
import { cleanupTempDir, createTempDir } from "./helpers/setup";

let tmpDir: string;

beforeEach(() => {
  tmpDir = createTempDir();
});

afterEach(() => {
  cleanupTempDir(tmpDir);
});

describe("readChangenotes", () => {
  it("finds changenotes when the path contains glob characters", async () => {
    const projectDir = join(tmpDir, "with [id] x");
    writeChangenoteFile(projectDir, { id: "note-one" });
    writeChangenoteFile(projectDir, { id: "note-two" });

    const changenotes = await readChangenotes(join(projectDir, ".changenotes"));

    expect(changenotes.map((c) => c.id).sort()).toEqual([
      "note-one",
      "note-two",
    ]);
  });

  it("returns an empty list when the directory does not exist", async () => {
    expect(await readChangenotes(join(tmpDir, "missing"))).toEqual([]);
  });
});
