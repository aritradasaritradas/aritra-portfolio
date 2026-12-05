# Aritra Das portfolio

Static site, no build step. The site root is this folder.

## Update content
- Text, roles, projects, posts, links: edit `data/content.js`
- New CV: replace `cv/Aritra_Das_CV.pdf` (keep the same file name)
- Photos and project screenshots: `images/` (project shots are named `project-<id>-1.jpg`, `-2.jpg`, `-3.jpg`)

## Deploy
Netlify: Add new site, Import from GitHub, pick this repo.
Build command: leave empty. Publish directory: `.`
Every change pushed to `main` goes live in about a minute.

## Motion layers
All three are marked blocks in `index.html` (search "Subtle motion layer", "Tab highlight" and "Interaction upgrade").
Delete a block to switch that effect off.
