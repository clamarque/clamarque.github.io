// ============================================================
// Charles Lamarque — Portfolio main.js
// Static HTML carries sane fallbacks; GitHub data refreshes them.
// ============================================================

// ------------------------------------------------------------
// Cached GitHub data layer
// ------------------------------------------------------------

const GH_USER = "clamarque"
const GH_CACHE_TTL = 60 * 60 * 1000 // 1h

function readCache(key) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return null
    const { ts, data } = JSON.parse(raw)
    if (Date.now() - ts > GH_CACHE_TTL) return null
    return data
  } catch {
    return null
  }
}

function writeCache(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify({ ts: Date.now(), data }))
  } catch {
    // localStorage might be full / disabled — ignore
  }
}

async function cachedFetch(key, url) {
  const cached = readCache(key)
  if (cached) return cached
  const res = await fetch(url)
  if (!res.ok) {
    throw new Error(`GitHub API ${res.status}`)
  }
  const data = await res.json()
  writeCache(key, data)
  return data
}

let _reposPromise = null

function getRepos() {
  if (!_reposPromise) {
    _reposPromise = cachedFetch(
      "gh:repos",
      `https://api.github.com/users/${GH_USER}/repos?per_page=100&type=owner&sort=pushed`
    )
      .then((repos) => (Array.isArray(repos) ? repos : []))
      .catch((e) => {
        _reposPromise = null
        throw e
      })
  }
  return _reposPromise
}

function renderOpenSourceMeta(repos) {
  const byName = new Map(repos.map((r) => [r.name.toLowerCase(), r]))
  document.querySelectorAll("[data-repo]").forEach((el) => {
    const repo = byName.get(el.dataset.repo.toLowerCase())
    if (!repo) return
    const parts = []
    if (repo.stargazers_count > 0) parts.push(`${repo.stargazers_count} ★`)
    if (repo.language) parts.push(repo.language)
    if (parts.length) el.textContent = parts.join(" · ")
  })
}

function initFooterYear() {
  const el = document.getElementById("footer-year")
  if (el) el.textContent = new Date().getFullYear()
}

// ------------------------------------------------------------
// Bootstrap
// ------------------------------------------------------------

document.addEventListener("DOMContentLoaded", () => {
  initFooterYear()
  // Hors ligne ou quota atteint : les valeurs du HTML restent en place.
  getRepos()
    .then(renderOpenSourceMeta)
    .catch((e) => console.warn("GitHub data unavailable", e))
})
