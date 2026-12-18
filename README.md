# Yusuf Sarigul: Portfolio

Personal portfolio site for Yusuf Sarigul, computer engineer working on AI-assisted applications, workflow automation and secure systems.

Live site: https://birdmafia.github.io/YUSUF_SARIGUL_RESUME/

## What's inside

- **Home**: who I am and what I work on now.
- **Experience**: Entergy (AI team), DriveNav senior design, cybersecurity internship and earlier roles.
- **Education**: B.S. Computer Engineering, Mississippi State University (2025).
- **Skills**: languages, tools, hardware, AI/ML and security, grouped by category.
- **Projects**: featured work ([Alert Triage Automation](https://github.com/BirdMafia/Alert-Triage-Automation), [IoT Guardian](https://github.com/BirdMafia/IoT-Guardian), [Windows Diagnostics Toolkit](https://github.com/BirdMafia/Windows-Diagnostics-Toolkit)) with a short write-up for each: the problem, what was built and what comes next.

Built with React 18, Vite and Framer Motion.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (for example `http://localhost:5173/YUSUF_SARIGUL_RESUME/`).

## Build

```bash
npm run build     # outputs to dist/
npm run preview   # serves the production build locally
```

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages through `.github/workflows/pages.yml`. Pull requests run the build as a check without deploying.

One-time setup: in the repository's **Settings > Pages**, set **Source** to **GitHub Actions**.

## Editing content

| What | File |
| --- | --- |
| Home intro | `src/App.jsx` |
| Jobs | `src/Experience.jsx` |
| Education | `src/Education.jsx` |
| Skills | `src/Skills.jsx` |
| Projects | `src/Projects.jsx` |
