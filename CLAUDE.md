# URL Dashboard

One page that lists my GitHub projects with a description, a live link and a source link.

## Stack
Plain HTML, CSS and JavaScript. No build step and no packages.
- `projects.js`: the project list
- `index.html`: layout, search and language filter

## Commands
- Open `index.html` in a browser.
- There are no automated tests.

## Rules
- Add or change projects in `projects.js` only. Use `liveUrl: null` when there is nothing to open in a browser.
- After changing `projects.js`, raise the version number after `projects.js?v=` in `index.html`, or browsers may show the old list.
- The site is public. Don't add details of private projects.

## Deployment
A push to `main` or `claude/github-projects-dashboard-ax6g6z` publishes the whole repo folder to GitHub Pages, including this file.

## Current focus
Not set.
