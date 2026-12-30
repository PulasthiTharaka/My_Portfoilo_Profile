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
- **About** with count-up stats and quick facts.
- **Experience timeline**, **text-focused project cards** with a live search bar (title, description, technology), category filters (Enterprise, Open Source, Cloud & Backend, Mobile, Web, Research), role badges, and links to the live app and source code where they are public. **Grouped skill badges**.
- **GitHub section:** public repositories load live from the GitHub API (cached in `localStorage` for 30 minutes, with a bundled snapshot fallback if GitHub is unreachable or rate-limited). Repositories that already have a project card are left out, so nothing shows twice. Other private or team projects from `extraRepos.js` are listed alongside them. Forked team projects are labelled. Private entries have **no link**, so visitors never see private code or hit a 404. Filters: search, Public / Private & Org, language, and sorting.
- **Freelance banner** above the contact section, with *Start a project* and *Email me* buttons.
- **Academic background** plus **Licenses & certifications**.
- **Direct contact:** a short form that opens the visitor's own email app with everything filled in (`mailto:`), a one-click **Copy email** button with "Copied!" feedback, and quick-action cards for email, GitHub, LinkedIn and the CV. No third-party email service and no API keys.
- **Downloadable CV** served from `public/cv/`. This is a public copy: no phone number and no referee contact details.
- **Print-friendly:** printing the page gives a clean, ink-friendly one-column CV.
- Accessibility: semantic landmarks, skip link, alt text, labelled icon links, keyboard-friendly menus, visible focus rings, and respect for "reduce motion".
- **Lightweight animations:** scroll reveals, hover lifts, count-up stats and filter fades, using CSS, `IntersectionObserver` and the Web Animations API. No animation library.
- Colour contrast of at least 4.5:1 for body text in all five themes.
- SEO: meta description, Open Graph and Twitter cards with a generated share image, JSON-LD `Person` data, sitemap, robots.txt and a web app manifest.

## Showcased work

**Live products**

| Product | What it is | Link |
|---|---|---|
| ARANA SPICES | Ceylon cinnamon and spice catalogue with WhatsApp/Messenger ordering | https://aranaproducts-7485c.web.app |
| Flora Bloom | Storefront and admin portal for plants, flowers and handmade accessories | https://florabloom-e7e78.web.app |
| SignalTrail | Telemetry comparison dashboard with APK downloads | https://common-4ffba.web.app |

**Open source**

- [CodeSentinel AI](https://github.com/PulasthiTharaka/CodeSentinel-AI): code security auditor and test-pack generator (flagship)
- [Budget Management System](https://github.com/PulasthiTharaka/Budget-Management-System): event and trip fund manager in .NET 10 and Blazor
- [TeaMate](https://github.com/PulasthiTharaka/TeaMate-Office-Tea-Counting-System): office tea ordering system with a live kitchen board
- [Supermarket OSGi Microservices](https://github.com/PulasthiTharaka/Supermarket-OSGi-Microservices)
- [Koa React Posts App](https://github.com/PulasthiTharaka/Koa-React-Posts-App)
- [Hotel Reservation Database](https://github.com/PulasthiTharaka/Hotel-Reservation-Database)

**Enterprise (CBL Group):** CBL Focus, CBL Smart Factory, AURA, Azure messaging and serverless, Android, and database engineering. Descriptions only; no source code or internal details.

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
│   └── robots.txt, sitemap.xml
├── scripts/
│   ├── optimize-images.mjs    # photos -> src/assets/profile, icons, share image
│   └── fetch-github-snapshot.mjs
└── src/
    ├── main.jsx, App.jsx
    ├── styles/                # themes.css (colour variables), global.css (reset, buttons, cards, print)
    ├── data/                  # ALL content lives here
    │   ├── profile.js         # name, title, contacts, about, social links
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

Everything shown on the page comes from `src/data/`. To add a project, add an object to `projects.js` (optional `liveUrl` and `repoUrl` add the buttons; only set `repoUrl` for public repositories). To change your title or links, edit `profile.js`. You never need to touch the components for content changes.

To list more private or organization repositories, add them to `extraRepos.js`. Use `visibility: 'org'` for public repos owned by a team-mate or organization (these get a link), and `visibility: 'private'` for private ones (no link is ever shown). To hide a public repository, add its name to `excludedRepos` in the same file.

A repository named in a project's `repoUrl` (or `repoName`, for private ones) is left out of the GitHub section automatically.

## Getting started

Requires Node.js 20+.

```powershell
npm install
npm run dev               # http://localhost:5173
```

### How the GitHub section gets its data

1. A `localStorage` copy less than 30 minutes old is used as is.
2. Otherwise the live GitHub API is called.
3. If that fails, an older cached copy is used, then `githubSnapshot.json`.
4. Entries from `extraRepos.js` are merged in. If one of your private repositories becomes public under the same name, the live entry replaces it.

Run `npm run snapshot` before deploying after you add, rename or remove repositories.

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
