# Pratik’s AI Blog

Pratik Sarkar’s technical notebook for AIOps, computer vision and deep learning. Written in Quarto Markdown with custom HTML layouts and original Canvas cover art.

## Start writing

1. Open [Write a post](https://pratiksarkar25.github.io/write.html) from the footer of [Pratik’s AI Blog](https://pratiksarkar25.github.io/). No installation is required for writing.
2. Give the article a title, summary and topic. Choose **Experiments** for a results report or type a new topic such as Tech Insights. The date controls the listing order. It does not schedule a future publication.
3. Add Markdown, Python snippets or a results table. Paste a public or unlisted YouTube URL with embedding allowed. Short links and Shorts links also work. The demo appears after the article. A YouTube watch link is included as a fallback. Video playback needs an internet connection and a supported web origin.
4. Preview and download the .qmd file. The browser keeps one local draft. Save a copy before clearing it. Keep private information out of the public repository.
5. Upload the .qmd file inside `posts/` in GitHub and commit to main. Only someone with repository write permission can publish. Wait for both build and deploy in Actions. If you already used the same date and title, change the filename before uploading to avoid replacing an article.

## Edit an existing post

Open its .qmd file in GitHub, use the pencil icon and commit your changes. Keep the filename to preserve the URL. For a new article use lowercase letters, numbers and hyphens for its filename. Add one front matter block at the top, then write Markdown. Example:

```yaml
---
title: "Ablation study"
summary: "How log retrieval changes candidate ranking."
date: "2026-12-24"
topic: "Experiments"
cover: "threshold"
draft: true
---
```

Remove draft: true when ready. Draft source files in public GitHub repositories are visible to everyone. To add a demo manually place youtube: "VIDEO_ID" in the header, substituting the eleven-character ID. Available covers are signal, video, cluster and threshold. For a custom figure, upload a file to assets/ and write ![Caption](assets/plot.png). Set featured: true on the post to feature and remove the flag on the old post. Keep at least one published post. To add a repository button, use repo: "Repository-Name" for a PratikSarkar25 repository.

## Deploy

The intended public repository is PratikSarkar25/pratiksarkar25.github.io. Use Settings > Pages > Source > GitHub Actions. Include the hidden .github/workflows/pages.yml file at the repository root. Run the workflow manually once if you enabled Pages after the first push. Subsequent pushes to main deploy automatically. The workflow builds from posts/ and assets/ each time. It does not commit generated pages back into the branch. Use the commands below to regenerate the local preview.

## Local development

Install Python 3.10+ and Quarto. Run these commands from the repository root:

```
python -m pip install -r requirements.txt
python build.py
python check.py
python -m http.server 8000 --directory dist
```

Open http://localhost:8000. Build again after making changes. The builder uses Quarto for rendering and falls back to standalone Pandoc for simple Markdown if Quarto is unavailable. Code examples are displayed without execution. Use Markdown second-level headings inside posts. Formulas use MathML. The HTML and asset files in dist/ are generated. Edit build.py, writer.html, assets/, and posts/ to customize the source. Change the site URL in build.py and the upload link in writer.html if you move to a different repository.
