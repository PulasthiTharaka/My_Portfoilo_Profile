# Pulasthi Gunasekara · Portfolio

[![Live site](https://img.shields.io/badge/live-portfolio--9b9f7.web.app-E11D48?style=flat)](https://portfolio-9b9f7.web.app/)
![React 19](https://img.shields.io/badge/React-19-20232A?style=flat&logo=react&logoColor=61DAFB)
![Vite 8](https://img.shields.io/badge/Vite-8-646CFF?style=flat&logo=vite&logoColor=white)
![Firebase Hosting](https://img.shields.io/badge/Firebase-Hosting-FFCA28?style=flat&logo=firebase&logoColor=black)

Personal portfolio of **Pulasthi Gunasekara**, Senior Software Engineer at Ceylon Biscuits Limited (CBL Group), Sri Lanka.

**Live site:** https://portfolio-9b9f7.web.app/

A single-page React site: hero, about, experience timeline, projects, skills, a GitHub repository browser, education with certifications, and a direct-contact section. It has five colour themes, scroll animations, a print-friendly layout, and works on phones, tablets and desktops.

| Home | Projects |
|:---:|:---:|
| <img src="docs/screenshots/portfolio-home.png" width="420" alt="Home section"> | <img src="docs/screenshots/portfolio-projects.png" width="420" alt="Projects section"> |

---

## Features

- **Five colour themes:** Crimson Obsidian (default), Cyber Slate, Emerald Dark, Aurora Violet and Minimal Light. The choice is saved in `localStorage`, follows you across open tabs, and is applied before first paint so the page never flashes the wrong colours. First-time visitors whose system is set to light mode get Minimal Light.
- **Top scroll-progress bar** and a **floating frosted-glass navbar** that highlights the section you're reading, plus a full-screen mobile menu.
- **Hero** with a typing animation of roles and *View Projects / Download CV / Contact Me* buttons.
- **About** with key stats and an AI-assisted engineering workflow highlight.
- **Experience timeline**, **text-focused project cards** with category filters (Enterprise, Cloud & Backend, Mobile, Web, Research) and role badges, and **grouped skill badges**.
- **GitHub section:** public repositories load live from the GitHub API (cached in `localStorage` for 30 minutes, with a bundled snapshot fallback if GitHub is unreachable or rate-limited). Team, organization and private projects from `extraRepos.js` are listed alongside them. Private entries have **no link**, so visitors never see private code or hit a 404. Filters: search, Public / Private & Org, language, and sorting.
- **Academic background** plus **Licenses & certifications**.
- **Direct contact:** a short form that opens the visitor's own email app with the subject and message filled in (`mailto:`), a one-click **Copy email** button with "Copied!" feedback, and quick-action cards for email, phone, WhatsApp, GitHub, LinkedIn and the CV. No third-party email service and no API keys.
- **Downloadable CV** served from `public/cv/`.
- **Print-friendly:** printing the page gives a clean, ink-friendly one-column CV.
- Accessibility: semantic landmarks, skip link, alt text, labelled icon links, keyboard-friendly menus, visible focus rings, and respect for "reduce motion".
- SEO: meta description, Open Graph and Twitter cards with a generated share image, JSON-LD `Person` data, and a web app manifest.

## Tech stack

| Area | Choice |
|---|---|
| UI | React 19 (function components and hooks), plain JavaScript + JSX |
| Build | Vite 8 |
| Styling | Hand-written CSS, one file per component, CSS custom properties for themes |
| Fonts | Poppins + JetBrains Mono (Google Fonts) |
| Images | `sharp` (dev-only script for resizing and compressing) |
| Lint | ESLint 10 with the React Hooks rules |
| Hosting | Firebase Hosting |

## Folder structure

```
my-cv/
├── index.html                 # SEO tags, fonts, theme-before-paint script
├── vite.config.js
├── eslint.config.js
├── firebase.json / .firebaserc
├── public/
│   ├── cv/Pulasthi-Gunasekara-CV.pdf
│   ├── favicon.svg, icon-192.png, icon-512.png, apple-touch-icon.png
│   ├── og-image.jpg           # social share image
│   ├── manifest.webmanifest
│   └── robots.txt
├── scripts/
│   ├── optimize-images.mjs    # photos -> src/assets/profile, icons, share image
│   └── fetch-github-snapshot.mjs
└── src/
    ├── main.jsx, App.jsx
    ├── styles/                # themes.css (colour variables), global.css (reset, buttons, cards, print)
    ├── data/                  # ALL content lives here
    │   ├── profile.js         # name, title, contacts, about, AI workflow text, social links
    │   ├── navigation.js      # menu items (desktop + mobile)
    │   ├── experience.js, projects.js, skills.js, education.js, certifications.js
    │   ├── extraRepos.js      # team/org and private repos for the GitHub section
    │   ├── themes.js
    │   └── githubSnapshot.json
    ├── hooks/                 # useTheme, useTypewriter, useActiveSection, useScrolled, useGithubRepos
    ├── assets/profile/        # profile photos
    └── components/            # one folder per component: Component.jsx + Component.css
```

### Editing content

Everything shown on the page comes from `src/data/`. To add a project, add an object to `projects.js`. To change your title or links, edit `profile.js`. You never need to touch the components for content changes.

To list more private or organization repositories, add them to `extraRepos.js`. Use `visibility: 'org'` for public repos owned by a team-mate or organization (these get a link), and `visibility: 'private'` for private ones (no link is ever shown).

## Getting started

Requires Node.js 20+.

```powershell
npm install
npm run dev               # http://localhost:5173
```

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |
| `npm run snapshot` | Refresh the bundled GitHub fallback (`src/data/githubSnapshot.json`) |
| `npm run images -- "<photo folder>"` | Re-generate optimized photos, icons and the share image |
| `npm run deploy` | Build and deploy to Firebase Hosting |

## Deploying to Firebase Hosting

The project is linked to the Firebase project `portfolio-9b9f7` (see `.firebaserc`), and `firebase.json` serves the `dist/` folder.

```powershell
npm install -g firebase-tools   # once
firebase login                  # once
npm run deploy                  # = npm run build && firebase deploy --only hosting
```

The site is then live at https://portfolio-9b9f7.web.app/.

## Credits

Designed and developed by [Pulasthi Tharaka](https://github.com/PulasthiTharaka).

## License

© Pulasthi Gunasekara. All rights reserved. The code structure may be used for reference; the personal content, photos and CV may not be reused.
