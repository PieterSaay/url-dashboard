# Decisions

## 2026-12-30: Read public repos from the GitHub API
**Decision:** The page reads the repo list from GitHub each time it opens. `projects.js` adds descriptions and private projects, and is the backup when GitHub can't be reached.

**Why:** The list kept by hand was out of date: three projects were missing, and one entry pointed to an empty repo.

**Trade-off:** The API is called without a token, because a token in a public page could be read by anyone. That limits it to 60 requests per hour for each connection and to public repos. The backup list can still go out of date.

## The project list is a file kept by hand
Replaced on 2026-12-30 by the decision above. Recorded from the code and git history.

**Decision:** Projects were listed in `projects.js` instead of being read from the GitHub API.
