---
bump: patch
---

# fix: point package types to the correct file

Previously, the `types` field in `package.json` pointed to `dist/index.d.mts`, which does not exist. TypeScript projects using the older `node10` module resolution could not find Cngpac's types.

The field now points to `dist/src/index.d.mts`. Projects using `bundler`, `node16`, or `nodenext` resolution were not affected.