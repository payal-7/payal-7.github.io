# Payal Panigrahy: Portfolio

A static website (HTML, CSS, JavaScript). No build step, no backend, free to host.

## Folder structure
```
index.html          the page
css/style.css       styling
js/main.js          behaviour (theme, tagline, project cards)
data/projects.json  ALL project information (edit this to update projects)
assets/resume.pdf   your resume (replace this file)
assets/images/      project screenshots
assets/blender/     Blender renders
```

## Preview on your computer
Browsers block loading `projects.json` when you double-click `index.html`. Use either:
- VS Code with the "Live Server" extension: right-click `index.html` > Open with Live Server, or
- Terminal: `python -m http.server 8000` inside this folder, then open http://localhost:8000

## 1. Replace the resume (do this first)
The included `assets/resume.pdf` is only a placeholder. Export a **public version** of your resume without your phone number, home address, or internal project names or other confidential company work. Save it as `resume.pdf` and replace the file in `assets/`. Keep the same filename; no code changes are needed.

## 2. Add or edit a project
Open `data/projects.json`. Copy a whole entry (from `{` to `}`), paste it after another entry with a comma between them, and edit:
```json
{
  "name": "Web Scraper",
  "description": "One or two sentences about what it does.",
  "category": "Python Development",
  "technologies": ["Python", "BeautifulSoup"],
  "github": "https://github.com/payal-7/web-scraper",
  "liveDemo": "",
  "image": "assets/images/web-scraper.png",
  "status": "published",
  "featured": true
}
```
- `status`: `"published"` or `"coming soon"`.
- `github` / `liveDemo`: leave `""` if there is no link; the button is hidden automatically.
- `featured`: `true` shows a large card with an image; `false` shows a compact card.
- `category`: filter buttons are created automatically from the categories you use.
- Only write descriptions and technologies that are true for the project.
- Every entry except the last needs a comma after `}`. If the projects vanish, check commas and quotes at https://jsonlint.com

## 3. Add a screenshot
1. Put the image in `assets/images/` (e.g. `web-scraper.png`, ideally 1280x640).
2. Set `"image": "assets/images/web-scraper.png"` in `projects.json`. File names are case-sensitive.

## 4. Add Blender renders
Put images in `assets/blender/`. In `index.html`, find the "Beyond Coding" section and replace a `<div class="slot">...</div>` with `<img src="assets/blender/your-file.jpg" alt="Describe the render">`.

## Publish with GitHub Pages
1. Create a repository (for example `payal-7.github.io` for a main site, or `portfolio`).
2. Upload all files so `index.html` is at the top level.
3. Go to Settings > Pages > Source: "Deploy from a branch", branch `main`, folder `/ (root)`, Save.
4. Your site appears at `https://payal-7.github.io/` (or `/portfolio/`) in a minute or two.

## Publish with Netlify
1. Sign in at netlify.com (free plan).
2. Add new site > Deploy manually, then drag this folder onto the page. Or choose Import from Git and select your repository (no build command, publish directory blank).
3. You can change the site name under Site settings.

## Updating later
Edit `projects.json` or replace a file, then upload or commit it again. The site updates automatically.
