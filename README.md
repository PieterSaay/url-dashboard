# URL Dashboard

A single-page dashboard listing all my published GitHub projects, with a short description and a link to each one, so I can jump straight to any repo from the browser.

## Usage

Open `index.html` directly in a browser, or enable **GitHub Pages** for this repo (Settings → Pages → Deploy from branch → `main` → `/root`) to get a hosted link.

Use the search box and language filter at the top to quickly find a project.

## Adding / updating projects

Edit `projects.js` — each entry is a plain object:

```js
{
  name: "repo-name",
  url: "https://github.com/owner/repo-name",
  description: "One-line description of what it does.",
  language: "JavaScript", // or null
  private: false
}
```
