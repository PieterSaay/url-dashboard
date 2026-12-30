// Builds the dashboard's project list from the GitHub API and projects.js.
// Loaded as a plain script in the browser and with require() in the tests.
const GITHUB_USER = "PieterSaay";
const DASHBOARD_REPO = "URL-dashboard";
const REPOS_API = `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed`;

function toProject(repo, savedProject) {
  return {
    name: repo.name,
    liveUrl: repo.has_pages
      ? `https://${GITHUB_USER.toLowerCase()}.github.io/${encodeURIComponent(repo.name)}/`
      : null,
    repoUrl: `https://github.com/${GITHUB_USER}/${encodeURIComponent(repo.name)}`,
    description: savedProject?.description || repo.description || "No description yet.",
    language: repo.language,
    private: false
  };
}

// The API only returns public repos, so private projects come from the saved list.
function mergeProjects(repos, savedProjects) {
  const savedByName = new Map(savedProjects.map(p => [p.name, p]));
  const publicProjects = repos
    .filter(r => !r.private && !r.fork && !r.archived && r.size > 0 && r.name !== DASHBOARD_REPO)
    .map(r => toProject(r, savedByName.get(r.name)));
  return [...publicProjects, ...savedProjects.filter(p => p.private)];
}

async function loadProjects(savedProjects, fetchFn = fetch) {
  try {
    const response = await fetchFn(REPOS_API, { headers: { Accept: "application/vnd.github+json" } });
    if (!response.ok) throw new Error(`GitHub API returned ${response.status}`);
    return { projects: mergeProjects(await response.json(), savedProjects), isLive: true };
  } catch (error) {
    console.warn("Showing the saved project list:", error.message);
    return { projects: savedProjects, isLive: false };
  }
}

// Names and descriptions come from outside this page, so never insert them as HTML.
function escapeHtml(text) {
  const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(text).replace(/[&<>"']/g, c => entities[c]);
}

if (typeof module !== "undefined") {
  module.exports = { mergeProjects, loadProjects, escapeHtml };
}
