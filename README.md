# My Journal

Live site: https://eeepysloth.github.io/myjournal/

A responsive journal website inspired by the dark dashboard reference.

## Write in Obsidian

The Obsidian vault is the root of this repository. Daily notes are set to go in `Entries/` using `Templates/Daily Note.md`. Obsidian Git commits and syncs changes every five minutes.

The website loads Markdown files from `Entries/` directly from GitHub. It skips `Entries/README.md`. Each note should have frontmatter like:

```yaml
---
date: 2026-12-03
tags:
  - journal
  - life
---
# Starting Again
A short preview appears on the home page.
```

## Public journal

This GitHub repository is public. Every committed file and note in it can be read by anyone, even if the website does not link to it. This vault is intended for notes you want public.

The `.gitignore` keeps local Obsidian settings and workspace state out of GitHub.