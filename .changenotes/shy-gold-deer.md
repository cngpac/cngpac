---
bump: patch
---

# fix(changenote): find changenotes when the project path contains `[` or `]`

Previously, the full path to `.changenotes/` was treated as part of a glob pattern. In a project folder with special characters in its path, such as `my-app [v2]`, Cngpac found no changenotes and reported no error while reading them.

Only the file name is matched as a pattern now, so the project path can contain any characters.

This also replaces the bundled `glob` package with the version built into Node.js, which makes the published package smaller.