---
bump: patch
---

# change: bundle semver, leaving no runtime dependencies

Previously, `semver` was the only package installed alongside Cngpac. It is now built in like everything else, so `npx cngpac` downloads a single package and always uses the `semver` version it was tested with.

Only the functions Cngpac needs are included. Version calculation, npm tags, and GitHub pre-release detection work as before.