---
bump: patch
---

# fix(init): set up Node.js 26 in the generated workflow

Previously, the `version.yml` workflow created by `cngpac init` did not specify a Node.js version, so releases ran on whichever version the GitHub runner provided. That could be older than the minimum Cngpac supports.

The generated workflow now sets up Node.js 26 for npm, yarn, pnpm, and bun projects. Existing workflows are not changed; add the version yourself if yours is missing it:

```yaml
- uses: actions/setup-node@v6
  with:
    node-version: 26
```