# My Journal

Live site: https://eeepysloth.github.io/myjournal/

A responsive journal website inspired by the dark dashboard reference.

## Write in Obsidian

The Obsidian vault is the root of this repository. Daily notes go in `Entries/` using `Templates/Daily Note.md`. Obsidian Git commits and syncs changes every five minutes.

The website shows Markdown notes from anywhere in the vault. It skips `README.md` files and everything in `Templates/`. Notes with a `date` and `tags` in YAML frontmatter display those details; a first-level heading becomes the title.

## Public journal

This GitHub repository is public. Every committed file and note in it can be read by anyone, even if the website does not link to it. This vault is intended for notes you want public.

The `.gitignore` keeps local Obsidian settings and workspace state out of GitHub.