---
bump: patch
---

# fix(changenote): preserve `inline code` and other markdown in titles

Previously, only the plain text of a changenote's `# Title` was read, so inline code, links, and bold or italic text vanished from commit messages and changelogs. For example, this title was committed as `fix: handle  flag`:

```markdown
# fix: handle `--push` flag
```

Inline markdown in titles is now kept exactly as written.