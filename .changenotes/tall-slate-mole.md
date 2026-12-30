---
bump: major
---

# change!: require Node.js 26.13 or later

The minimum supported Node.js version is now 26.13.0, the first Node.js 26 LTS release. Previously, it was 24.14.0.

Before upgrading, update Node.js both locally and in the CI workflow that runs `cngpac version`:

```yaml
- uses: actions/setup-node@v4
  with:
    node-version: 26
```