# Amanuel Teshome Kebede — Portfolio

Personal portfolio for **Upwork**, GitHub, and recruiter outreach.

**Live site:** [https://amandela1.github.io/portfolio/](https://amandela1.github.io/portfolio/)

Built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion.

## Upwork

Use this URL in your Upwork profile under **Portfolio** or **Website**:

```
https://amandela1.github.io/portfolio/
```

## Local development

```powershell
cd C:\Users\amanu\Desktop\portfolio
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Environment variables

Copy `.env.example` to `.env` for the contact form:

```env
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/YOUR_FORM_ID
```

Get a free endpoint at [formspree.io](https://formspree.io).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |
| `npm run lint` | ESLint |

## Deploy (GitHub Pages)

Pushing to `main` automatically deploys via GitHub Actions.

1. Create a public repo named **`portfolio`** on GitHub under **Amandela1**
2. Push this project to `main`
3. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**
4. After the workflow finishes, the site is live at `https://amandela1.github.io/portfolio/`

## Before going live

- [ ] Replace `public/resume.pdf` with your real resume
- [ ] Add `public/profile.jpg` (optional headshot)
- [ ] Set `VITE_FORMSPREE_ENDPOINT` in GitHub repo **Settings → Secrets and variables → Actions** (or use repo Variables)
- [ ] Add project screenshots when ready

## Project structure

```
src/
  components/   layout, sections, ui
  data/         experience, projects, skills (edit content here)
  hooks/        theme, animations, active section
  lib/          site config, animations, utils
```

Update copy in `src/data/` and `src/lib/site-config.ts` — no need to touch components for content changes.
