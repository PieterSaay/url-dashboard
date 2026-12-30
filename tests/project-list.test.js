const { test } = require("node:test");
const assert = require("node:assert/strict");
const { mergeProjects, loadProjects, escapeHtml } = require("../project-list.js");

const repo = (name, extra = {}) => ({
  name, description: null, language: "HTML", private: false, fork: false,
  archived: false, size: 10, has_pages: false, ...extra
});
const saved = (name, extra = {}) => ({
  name, liveUrl: null, repoUrl: `https://github.com/PieterSaay/${name}`,
  description: `Saved ${name}`, language: null, private: false, ...extra
});

test("a new public repo appears without being in projects.js", () => {
  const [project] = mergeProjects([repo("new-app", { description: "From GitHub" })], []);
  assert.equal(project.name, "new-app");
  assert.equal(project.description, "From GitHub");
  assert.equal(project.repoUrl, "https://github.com/PieterSaay/new-app");
});

test("a deleted repo disappears even if projects.js still has it", () => {
  assert.deepEqual(mergeProjects([], [saved("deleted-app")]), []);
});

test("the live link follows GitHub Pages", () => {
  const [withSite, withoutSite] = mergeProjects([repo("a", { has_pages: true }), repo("b")], []);
  assert.equal(withSite.liveUrl, "https://pietersaay.github.io/a/");
  assert.equal(withoutSite.liveUrl, null);
});

test("a description in projects.js wins, and a missing one gets a placeholder", () => {
  const [a, b] = mergeProjects([repo("a", { description: "From GitHub" }), repo("b")], [saved("a")]);
  assert.equal(a.description, "Saved a");
  assert.equal(b.description, "No description yet.");
});

test("empty, archived and forked repos and the dashboard itself are hidden", () => {
  const repos = [
    repo("empty", { size: 0 }), repo("old", { archived: true }),
    repo("copy", { fork: true }), repo("URL-dashboard"), repo("shown")
  ];
  assert.deepEqual(mergeProjects(repos, []).map(p => p.name), ["shown"]);
});

test("private projects are kept from projects.js", () => {
  const names = mergeProjects([repo("a")], [saved("secret", { private: true })]).map(p => p.name);
  assert.deepEqual(names, ["a", "secret"]);
});

test("loadProjects uses the GitHub list when the API answers", async () => {
  const result = await loadProjects([], async () => ({ ok: true, json: async () => [repo("a")] }));
  assert.equal(result.isLive, true);
  assert.deepEqual(result.projects.map(p => p.name), ["a"]);
});

test("loadProjects falls back to projects.js on an API error or no connection", async () => {
  const list = [saved("a")];
  const failures = [
    async () => ({ ok: false, status: 403 }),
    async () => { throw new TypeError("Failed to fetch"); }
  ];
  for (const fetchFn of failures) {
    assert.deepEqual(await loadProjects(list, fetchFn), { projects: list, isLive: false });
  }
});

test("escapeHtml makes markup harmless", () => {
  assert.equal(escapeHtml(`<img src="x" onerror='a&b'>`),
    "&lt;img src=&quot;x&quot; onerror=&#39;a&amp;b&#39;&gt;");
});
