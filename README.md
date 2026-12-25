# yan-orbit.github.io

Personal homepage and blog, built with [Astro](https://astro.build).

- Projects: edit `src/data/projects.ts`.
- Run locally: `npm install`, then `npm run dev`.
- New post: sign in to [Pages CMS](https://app.pagescms.org) with GitHub, open this repository, and choose **Blog**. Posts start as drafts. Turn off **Draft** and save to publish. The form is set up in `.pages.yml`; keep its fields in line with `src/content.config.ts`.
- Images: insert them in the editor. They are stored in `src/assets/blog/`, and the build makes smaller versions for the site.

You can also write a post by hand: add a `.md` file to `src/content/blog/` and push to `main`. The file name becomes the URL.

```md
---
title: Post title
description: One sentence about the post
date: 2026-12-24
---

Text starts here.
```

Add `lang: zh-CN` for a post in Chinese, or `draft: true` to keep a post off the site.
