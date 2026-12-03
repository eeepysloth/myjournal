# My Journal

A small, responsive journal site inspired by the supplied dark dashboard screenshot.

## Preview

Once GitHub Pages is enabled for this repository, the site will be available at:

`https://eeepysloth.github.io/myjournal/`

In **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.

## Entries

The home page currently uses sample entries from `entries.json`. Replace them with entries you intend to publish. This repository is public, so every committed file and note in it can be read by anyone, even when the site does not link to it.

For private journaling, keep the private vault in a separate private repository. Only copy entries you explicitly want public into this site's `entries.json`.

## Obsidian

Do not point Obsidian Git at this public repository for a private vault: that would publish every committed vault file. A safe automatic publishing setup needs a private vault repo and a separate public site repo, with a publish step that copies only approved notes.
