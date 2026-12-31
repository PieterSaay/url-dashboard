# URL Dashboard

One page that lists my GitHub projects with a description, a live link and a source link.

## Stack
Plain HTML, CSS and JavaScript. No build step and no packages.
- `project-list.js`: reads public repos from the GitHub API and merges them with `projects.js`
- `projects.js`: descriptions, private projects and the backup list
- `index.html`: layout, search and language filter

## Commands
- Open `index.html` in a browser.
- `node --test`: runs the tests in `tests/`

## Rules
- Public repos appear by themselves. Forks, archived repos, empty repos and this repo are hidden.
- Use `projects.js` only for a better description, a private project or the backup list.
- After changing `projects.js` or `project-list.js`, raise the number after its `?v=` in `index.html`, or browsers may load the old file.
- Pass every value from GitHub or `projects.js` through `escapeHtml` before adding it to the page.
- The site is public. Never add an API token, and don't add details of private projects.

## Deployment
Every push runs the tests on GitHub. A push to `main` also publishes the whole repo folder to GitHub Pages, including this file, but only if the tests pass.

## Gotchas
- Without a token, GitHub allows 60 API requests per hour for each internet connection. After that, the page shows the backup list and says so.
- "Open app" only appears when GitHub Pages is on for the repo.

## Current focus
Not set.
