# Pulasthi Gunasekara · Portfolio

Personal portfolio of **Pulasthi Gunasekara**, Senior Software Engineer at Ceylon Biscuits Limited (CBL Group), Sri Lanka.

**Live site:** https://portfolio-9b9f7.web.app/

A single-page React site: hero, about, experience timeline, featured projects, skills, a live GitHub repository browser, education, references and a working contact form. It has five colour themes, scroll animations, and works on phones, tablets and desktops.

---

## Features

- **Five colour themes:** Crimson Obsidian (default), Cyber Slate, Emerald Dark, Aurora Violet and Minimal Light. The choice is saved in `localStorage`, follows you across open tabs, and is applied before first paint so the page never flashes the wrong colours. First-time visitors whose system is set to light mode get Minimal Light.
- **Sticky glass navbar** that highlights the section you are reading, plus a full-screen mobile menu.
- **Hero** with a typing animation of roles, and *View Projects / Download CV / Contact Me* buttons.
- **Experience timeline**, **project cards with category filters**, **grouped skill badges**, **education cards**.
- **Live GitHub section:** loads public repositories from the GitHub API, with search, language filters and sorting (recently updated / most stars). Responses are cached in `localStorage` for 30 minutes. If GitHub is unreachable or rate-limited, it falls back to the last cache, then to a bundled snapshot, so the section never looks broken.
- **References:** contact details are hidden behind a "Show contact details" button (configurable).
- **Contact form** (EmailJS): validation, loading state, success and error messages, spam honeypot, and the form only clears on success. If EmailJS isn't configured, the button opens the visitor's email app with the message filled in. There's also a copy-email button and a plain `mailto:` link.
- **Downloadable CV** served from `public/cv/`.
- Accessibility: semantic landmarks, skip link, alt text, labelled icon links, keyboard-friendly menus, visible focus rings, and respect for "reduce motion".
- SEO: meta description, Open Graph and Twitter cards with a generated share image, JSON-LD `Person` data, and a web app manifest.

## Tech stack

| Area | Choice |
|---|---|
| UI | React 19 (function components and hooks), plain JavaScript + JSX |
| Build | Vite 8 |
| Styling | Hand-written CSS, one file per component, CSS custom properties for themes |
| Fonts | Poppins + JetBrains Mono (Google Fonts) |
| Email | `@emailjs/browser` |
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
├── .env.example               # EmailJS variable names (copy to .env)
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
    ├── styles/                # themes.css (colour variables), global.css (reset, buttons, cards...)
    ├── data/                  # ALL content lives here
    │   ├── profile.js         # name, title, contacts, about, social links
    │   ├── navigation.js      # menu items (desktop + mobile)
    │   ├── experience.js, projects.js, skills.js, education.js, references.js
    │   ├── themes.js
    │   └── githubSnapshot.json
    ├── hooks/                 # useTheme, useTypewriter, useActiveSection, useScrolled, useGithubRepos
    ├── assets/                # profile photos, project screenshots
    └── components/            # one folder per component: Component.jsx + Component.css
```

### Editing content

Everything shown on the page comes from `src/data/`. To add a project, add an object to `projects.js`. To change your title or links, edit `profile.js`. You never need to touch the components for content changes.

To show referees' phone numbers and emails straight away, set `showContactsByDefault: true` in `references.js`. To hide them completely ("available on request"), set it to `null`.

## Getting started

Requires Node.js 20+.

```powershell
npm install
copy .env.example .env    # then fill in the EmailJS values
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

## Contact form (EmailJS) setup

1. Sign in at [emailjs.com](https://dashboard.emailjs.com) and open your email service and template.
2. Copy `.env.example` to `.env` and fill in:

   ```
   VITE_EMAILJS_SERVICE_ID=your_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_template_id
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   ```

3. The template receives these variables: `name`, `from_name`, `email`, `reply_to`, `subject`, `message`.
4. Rebuild. Vite bakes `VITE_*` values into the bundle at build time, so a build made without `.env` shows the email-app fallback instead.

The EmailJS public key is meant to be public (it's visible in the browser either way). To stop others using it, add your site's domain to the allow-list in the EmailJS dashboard (Account → Security).

## Deploying to Firebase Hosting

The project is linked to the Firebase project `portfolio-9b9f7` (see `.firebaserc`), and `firebase.json` serves the `dist/` folder.

```powershell
npm install -g firebase-tools   # once
firebase login                  # once
npm run deploy                  # = npm run build && firebase deploy --only hosting
```

The site is then live at https://portfolio-9b9f7.web.app/.

## License

© Pulasthi Gunasekara. All rights reserved. The code structure may be used for reference; the personal content, photos and CV may not be reused.
