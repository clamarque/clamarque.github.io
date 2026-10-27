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

let _userPromise = null
let _reposPromise = null

function getUser() {
  if (!_userPromise) {
    _userPromise = cachedFetch(
      "gh:user",
      `https://api.github.com/users/${GH_USER}`
    ).catch((e) => {
      _userPromise = null
      throw e
    })
  }
  return _userPromise
}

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

function sumStars(repos) {
  return repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0)
}

// ------------------------------------------------------------
// GitHub card: languages + repos / stars / followers
// ------------------------------------------------------------

const LANG_BAR_COLORS = ["var(--bar-1)", "var(--bar-2)", "var(--bar-3)"]

function escapeHtml(str) {
  return String(str).replace(/[&<>"]/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
  })[c])
}

function renderLanguages(repos) {
  const langsEl = document.getElementById("gh-langs")
  if (!langsEl) return

  const totals = {}
  repos.forEach((r) => {
    if (r.fork || !r.language) return
    totals[r.language] = (totals[r.language] || 0) + (r.size || 1)
  })
  const all = Object.entries(totals)
  if (all.length === 0) return // keep static fallback

  const sum = all.reduce((a, [, v]) => a + v, 0)
  const top = all.sort((a, b) => b[1] - a[1]).slice(0, 3)

  langsEl.innerHTML = top
    .map(([name, val], i) => {
      const pct = Math.round((val / sum) * 100)
      return `
        <li class="gh-lang">
          <span>${escapeHtml(name)}</span>
          <span class="gh-lang__bar" style="--w: ${pct}%; --c: ${LANG_BAR_COLORS[i]}"></span>
          <span class="gh-lang__pct mono">${pct} %</span>
        </li>`
    })
    .join("")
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

async function renderGitHub() {
  try {
    const [user, repos] = await Promise.all([getUser(), getRepos()])

    const set = (id, value) => {
      const el = document.getElementById(id)
      if (el && typeof value === "number") el.textContent = value
    }
    set("gh-repos", user.public_repos)
    set("gh-followers", user.followers)
    set("gh-stars", sumStars(repos))

    renderLanguages(repos)
    renderOpenSourceMeta(repos)
  } catch (e) {
    // Rate limit / offline: static fallbacks stay in place.
    console.warn("GitHub data unavailable", e)
  }
}

// ------------------------------------------------------------
// Animated stat counters
// ------------------------------------------------------------

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

function animateCount(el, to, suffix) {
  if (!el) return
  if (prefersReducedMotion() || typeof requestAnimationFrame !== "function") {
    el.textContent = to + suffix
    return
  }
  const duration = 1000
  const start = performance.now()
  const tick = (now) => {
    const p = Math.min(1, (now - start) / duration)
    const eased = 1 - Math.pow(1 - p, 3)
    el.textContent = Math.round(to * eased) + suffix
    if (p < 1) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}

function initStatCounters() {
  const section = document.getElementById("section-stats")
  if (!section) return

  const run = () => {
    animateCount(
      document.getElementById("stats-years"),
      new Date().getFullYear() - 2016,
      ""
    )
    animateCount(document.getElementById("stats-projects"), 20, "+")
    getRepos()
      .then((repos) => {
        const stars = sumStars(repos)
        if (stars > 0) {
          animateCount(document.getElementById("stats-stars"), stars, "")
        }
      })
      .catch(() => {})
  }

  if (!("IntersectionObserver" in window)) {
    run()
    return
  }
  const io = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io.disconnect()
        run()
      }
    },
    { threshold: 0.4 }
  )
  io.observe(section)
}

// ------------------------------------------------------------
// Scroll reveal + footer year
// ------------------------------------------------------------

function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal")
  if (!("IntersectionObserver" in window) || elements.length === 0) {
    elements.forEach((el) => el.classList.add("is-visible"))
    return
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible")
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  )
  elements.forEach((el) => observer.observe(el))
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
  initScrollReveal()
  initStatCounters()
  renderGitHub()
})
