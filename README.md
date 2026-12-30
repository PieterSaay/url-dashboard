# URL Dashboard

A single-page dashboard listing all my published GitHub projects, with a short description and a link to each one, so I can jump straight to any repo from the browser.

## Usage

Open `index.html` directly in a browser, or enable **GitHub Pages** for this repo (Settings → Pages → Deploy from branch → `main` → `/root`) to get a hosted link.

Use the search box and language filter at the top to quickly find a project.

## Adding / updating projects

Public repos are read from the GitHub API, so new ones appear by themselves. Forks, archived repos and empty repos are hidden.

Edit `projects.js` to set a better description, add a private project or update the backup list that is shown when GitHub can't be reached:

```js
{
  name: "repo-name",
  liveUrl: "https://owner.github.io/repo-name/", // or null
  repoUrl: "https://github.com/owner/repo-name",
  description: "One-line description of what it does.",
  language: "JavaScript", // or null
  private: false
}
```

## Tests

```
node --test
```
