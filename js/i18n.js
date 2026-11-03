// ============================================================
// Bilingual content (FR / EN) for Charles Lamarque portfolio
// FR is the source language (also hard-coded in index.html).
// ============================================================

const I18N = {
  fr: {
    "nav.skip": "Aller au contenu",
    "nav.services": "Services",
    "nav.work": "Projets",
    "nav.experience": "Parcours",
    "nav.cta": "Me contacter",

    "hero.available": "Disponible en freelance",
    "hero.meta": "10+ ans en ESN · Lille",
    "hero.title": "Je conçois des produits web <em>rapides, fiables</em> et beaux.",
    "hero.body":
      "Je suis Charles, développeur full-stack JavaScript. <strong>Plus de dix ans</strong> à livrer pour le retail &amp; l'e-commerce, l'immobilier, l'énergie et le transport — de l'idée à la production, sans superflu.",
    "hero.cta.work": "Voir mes projets",
    "hero.cta.talk": "Discutons-en →",

    "stats.years": "Années d'expérience",
    "stats.projects": "Projets livrés",
    "stats.stars": "Étoiles GitHub",
    "stats.coffees": "Cappuccinos par jour",

    "positioning.eyebrow": "I. Positionnement",
    "positioning.title": "Builder, <em>pas juste</em> développeur.",
    "positioning.body":
      "Dix ans de conseil m'ont appris que livrer du code ne suffit pas. Je pense produit, je me soucie du résultat business et de la maintenabilité long terme — comme un membre d'équipe fiable. Le résultat : des apps livrées plus vite, qui scalent proprement et qui font plaisir à utiliser.",
    "about.daily": "Au quotidien",

    "gh.langs": "Langages GitHub",
    "gh.repos": "dépôts",
    "gh.stars": "étoiles",
    "gh.followers": "abonnés",

    "now.building.title": "Je construis",
    "now.building.body":
      "Badminton Manager, une web app pour organiser sessions, joueurs et matchs — en Next.js et TypeScript.",
    "now.learning.title": "J'apprends",
    "now.learning.body":
      "React Server Components, runtimes edge et workflows de dev assistés par IA.",
    "now.exploring.title": "J'explore",
    "now.exploring.body":
      "Design systems, motion design et patterns d'UI accessibles.",

    "services.eyebrow": "II. Services",
    "services.title": "Comment je peux <em>aider</em>",
    "services.lead":
      "Trois façons de travailler ensemble. Chaque mission démarre par un appel découverte gratuit pour cadrer le bon format.",
    "services.popular": "Le plus demandé",
    "services.quote": "Sur devis",
    "services.cta": "Discutons-en →",

    "services.mvp.title": "MVP & build produit",
    "services.mvp.desc":
      "D'une idée à une v1 livrable et soignée. Stack moderne, architecture propre, vrais utilisateurs en semaines — pas en mois.",
    "services.mvp.b1": "Architecture & choix techniques",
    "services.mvp.b2": "Frontend, API & base de données",
    "services.mvp.b3": "Hébergement & CI/CD",

    "services.dev.title": "Développement continu",
    "services.dev.desc":
      "Intégré comme dev full-stack senior dans votre équipe. Livrer des features, hausser la qualité, mentorer les juniors si besoin.",
    "services.dev.b1": "Livraison de features & code reviews",
    "services.dev.b2": "Couverture front & back",
    "services.dev.b3": "Async-friendly, full remote",

    "services.audit.title": "Audit & refactor",
    "services.audit.desc":
      "Revue de code, audit performance & UX d'une app existante, avec un plan d'actions priorisé. Implémentation en option.",
    "services.audit.b1": "Revue architecture & code",
    "services.audit.b2": "Performance & SEO",
    "services.audit.b3": "Rapport écrit & roadmap",

    "work.eyebrow": "III. Projets",
    "work.title": "Ce que j'ai <em>construit</em>",
    "work.lead":
      "Une sélection de projets favoris, de l'interface utilisateur à l'architecture backend.",
    "work.cta": "Tous les projets ↗",

    "repo.badminton":
      "Organiser et gérer sessions, joueurs et matchs de badminton — pensée pour fluidifier la coordination de club et d'événements.",
    "repo.hubmovies":
      "Une application mobile-first pour gérer films et séries.",
    "repo.contelune":
      "Histoires du soir interactives pour enfants : on choisit un thème et des héros, une IA locale raconte à voix haute une histoire illustrée, chapitre par chapitre.",
    "repo.crema":
      "Suivi de budget et de patrimoine qui explique simplement : budget du mois, import des relevés bancaires, comptes, crédits et bilan mensuel.",
    "work.local": "Projet perso · local",

    "oss.kibana_health":
      "Plugin Kibana 4.x à 7.x qui colore une métrique selon l'état de santé prévu.",
    "oss.angular_dashboard": "Plateforme de gestion de collaborateurs.",
    "oss.kibana_installer":
      "Script Node pour installer automatiquement des plugins Kibana 5.",
    "oss.workflow":
      "Gulpfile rapide pour optimiser les images et compiler/minifier le Sass.",

    "exp.eyebrow": "IV. Parcours",
    "exp.title": "Mon <em>parcours</em>",
    "exp.1.date": "2025 — auj.",
    "exp.1.role": "Tech lead · développeur full-stack",
    "exp.1.desc":
      "Maintenance applicative de niveau 3 sur Millenium, l'application de gestion immobilière de Foncia (7 000 utilisateurs) : analyse des causes racines, correctifs en production, monitoring. Tech lead depuis novembre 2025.",
    "exp.2.role": "Lead dev full-stack — conseil",
    "exp.2.m1":
      "Refonte d'une app de gestion des stocks utilisée par des milliers de professionnels, en lead d'une équipe de 5 devs.",
    "exp.2.m2":
      "Refonte de la plateforme de gestion SILO, dans le secteur de l'énergie.",
    "exp.3.role": "Du front-end au full-stack — conseil",
    "exp.3.m1":
      "Refonte du site e-commerce et design system en lit-element (3 ans).",
    "exp.3.m2": "Refonte du tunnel de commande en Next.js.",
    "exp.3.m3":
      "Six applications internes : recrutement, RH, data (MDM), ciblage marketing par machine learning.",
    "exp.3.m4.label": "Aussi",
    "exp.4.role": "Développeur front-end — conseil",
    "exp.4.m1":
      "Plateforme de supervision sur la suite Elastic et plugins Kibana, puis plateforme d'intégration continue dans le cloud.",
    "exp.5.role": "Diplôme d'ingénieur, informatique",
    "exp.5.desc":
      "Titre RNCP niveau 1 « Expert en informatique et systèmes d'information » : systèmes & réseaux, développement applicatif, bases de données, gestion de projet.",
    "exp.5.stack": "Formation",
    "exp.more": "Parcours détaillé sur LinkedIn ↗",

    "contact.eyebrow": "V. Contact",
    "contact.title":
      "Un projet en tête ? <em>Parlons-en autour d'un cappuccino.</em>",
    "contact.body":
      "Missions freelance, builds produit, audits techniques — je réponds généralement sous 24h. Basé à Lille, télétravail dans toute l'Europe.",

    "footer.copy": "Charles Lamarque · Conçu à Lille",
  },

  en: {
    "nav.skip": "Skip to content",
    "nav.services": "Services",
    "nav.work": "Work",
    "nav.experience": "Experience",
    "nav.cta": "Get in touch",

    "hero.available": "Available for freelance",
    "hero.meta": "10+ yrs in consulting · Lille",
    "hero.title": "I build web products that are <em>fast, reliable</em> &amp; beautiful.",
    "hero.body":
      "I'm Charles, a full-stack JavaScript developer. <strong>Over ten years</strong> delivering for retail &amp; e-commerce, real estate, energy and transport — from idea to production, no bloat.",
    "hero.cta.work": "View my work",
    "hero.cta.talk": "Let's talk →",

    "stats.years": "Years of experience",
    "stats.projects": "Projects shipped",
    "stats.stars": "GitHub stars",
    "stats.coffees": "Cappuccinos per day",

    "positioning.eyebrow": "I. Positioning",
    "positioning.title": "Builder, <em>not just</em> coder.",
    "positioning.body":
      "A decade of consulting taught me that shipping code isn't enough. I think product, care about the business outcome and long-term maintainability — the way a reliable team member does. The result: apps that ship faster, scale cleaner and feel right to use.",
    "about.daily": "Day to day",

    "gh.langs": "GitHub languages",
    "gh.repos": "repos",
    "gh.stars": "stars",
    "gh.followers": "followers",

    "now.building.title": "Building",
    "now.building.body":
      "Badminton Manager, a web app to organize sessions, players and matches — in Next.js and TypeScript.",
    "now.learning.title": "Learning",
    "now.learning.body":
      "React Server Components, edge runtimes and AI-assisted developer workflows.",
    "now.exploring.title": "Exploring",
    "now.exploring.body":
      "Design systems, motion design and accessible UI patterns.",

    "services.eyebrow": "II. Services",
    "services.title": "How I can <em>help</em>",
    "services.lead":
      "Three ways we can work together. Every mission starts with a free discovery call to scope the right format.",
    "services.popular": "Most asked",
    "services.quote": "On request",
    "services.cta": "Let's talk →",

    "services.mvp.title": "MVP & product build",
    "services.mvp.desc":
      "From an idea to a polished, shippable v1. Modern stack, clean architecture, real users in weeks — not months.",
    "services.mvp.b1": "Architecture & tech choices",
    "services.mvp.b2": "Frontend, API & database",
    "services.mvp.b3": "Hosting & CI/CD",

    "services.dev.title": "Ongoing development",
    "services.dev.desc":
      "Embedded as a senior full-stack developer in your team. Ship features, raise quality, mentor juniors when needed.",
    "services.dev.b1": "Feature delivery & code reviews",
    "services.dev.b2": "Frontend & backend coverage",
    "services.dev.b3": "Async-friendly, remote-first",

    "services.audit.title": "Audit & refactor",
    "services.audit.desc":
      "Code review, performance & UX audit of an existing app, with a prioritized action plan. Optional implementation.",
    "services.audit.b1": "Architecture & code review",
    "services.audit.b2": "Performance & SEO",
    "services.audit.b3": "Written report & roadmap",

    "work.eyebrow": "III. Work",
    "work.title": "Things I've <em>built</em>",
    "work.lead":
      "A selection of favorite projects, from user interfaces to backend architecture.",
    "work.cta": "All projects ↗",

    "repo.badminton":
      "Organize and manage badminton sessions, players and matches — built to streamline club and event coordination.",
    "repo.hubmovies":
      "A mobile-first application for managing films and series.",
    "repo.contelune":
      "Interactive bedtime stories for kids: pick a theme and heroes, and a local AI reads aloud an illustrated story, chapter by chapter.",
    "repo.crema":
      "Budget and net-worth tracker that explains things simply: monthly budget, bank statement import, accounts, loans and monthly review.",
    "work.local": "Personal project · local",

    "oss.kibana_health":
      "Kibana 4.x to 7.x plugin that colors a metric according to its expected health state.",
    "oss.angular_dashboard": "Employee management platform.",
    "oss.kibana_installer":
      "Node script to automatically install Kibana 5 plugins.",
    "oss.workflow":
      "Fast Gulpfile to optimize images and compile/minify Sass.",

    "exp.eyebrow": "IV. Experience",
    "exp.title": "My <em>journey</em>",
    "exp.1.date": "2025 — now",
    "exp.1.role": "Tech lead · full-stack developer",
    "exp.1.desc":
      "Level-3 application maintenance on Millenium, Foncia's real-estate management platform (7,000 users): root-cause analysis, production fixes, monitoring. Tech lead since November 2025.",
    "exp.2.role": "Lead full-stack developer — consulting",
    "exp.2.m1":
      "Rebuilt a stock-management app used by thousands of professionals, leading a team of 5 developers.",
    "exp.2.m2": "Rebuilt the SILO management platform, in the energy sector.",
    "exp.3.role": "From front-end to full-stack — consulting",
    "exp.3.m1":
      "E-commerce site redesign and lit-element design system (3 years).",
    "exp.3.m2": "Checkout funnel rebuild in Next.js.",
    "exp.3.m3":
      "Six internal apps: recruiting, HR, data (MDM), machine-learning marketing targeting.",
    "exp.3.m4.label": "Also",
    "exp.4.role": "Front-end developer — consulting",
    "exp.4.m1":
      "End-to-end monitoring platform on the Elastic stack and Kibana plugins, then a cloud continuous-integration platform.",
    "exp.5.role": "Engineering degree, Computer Science",
    "exp.5.desc":
      "RNCP level-1 title \"IT & information systems expert\": systems & networks, application development, databases, project management.",
    "exp.5.stack": "Education",
    "exp.more": "Full background on LinkedIn ↗",

    "contact.eyebrow": "V. Contact",
    "contact.title":
      "Got a project in mind? <em>Let's talk over a cappuccino.</em>",
    "contact.body":
      "Freelance missions, product builds, technical audits — I usually reply within 24h. Based in Lille, working remotely across Europe.",

    "footer.copy": "Charles Lamarque · Made in Lille",
  },
}

const LANG_KEY = "lang"
const SUPPORTED = ["fr", "en"]

function readSavedLang() {
  try {
    return localStorage.getItem(LANG_KEY)
  } catch {
    return null
  }
}

function detectInitialLang() {
  const saved = readSavedLang()
  if (saved && SUPPORTED.includes(saved)) return saved
  const browser = (navigator.language || "fr").slice(0, 2).toLowerCase()
  return browser === "en" ? "en" : "fr"
}

let currentLang = "fr"

function applyLang(lang) {
  const dict = I18N[lang] || I18N.fr
  currentLang = lang
  document.documentElement.setAttribute("lang", lang)

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n")
    if (dict[key] != null) el.textContent = dict[key]
  })

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html")
    if (dict[key] != null) el.innerHTML = dict[key]
  })

  const toggle = document.getElementById("lang-toggle")
  if (toggle) {
    toggle.querySelectorAll("[data-lang]").forEach((el) => {
      el.classList.toggle("is-active", el.dataset.lang === lang)
    })
    toggle.setAttribute(
      "aria-label",
      lang === "fr" ? "Switch to English" : "Passer en français"
    )
  }

  try {
    localStorage.setItem(LANG_KEY, lang)
  } catch { }
}

function initI18n() {
  const initial = detectInitialLang()
  if (initial !== "fr") applyLang(initial)
  else currentLang = "fr"

  const toggle = document.getElementById("lang-toggle")
  if (toggle) {
    toggle.addEventListener("click", () => {
      applyLang(currentLang === "fr" ? "en" : "fr")
    })
  }
}

document.addEventListener("DOMContentLoaded", initI18n)
