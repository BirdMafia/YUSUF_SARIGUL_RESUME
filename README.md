# Yusuf Sarigul: Portfolio

Personal site for Yusuf Sarigul, computer engineer on the Artificial Intelligence team at Entergy.
It follows the look of the resume PDF and features four cross-platform projects:

| Project | What it is | Repo |
| --- | --- | --- |
| PC Health | Health checks and automatic driver updates for Windows, macOS and Linux | [Windows-Diagnostics-Toolkit](https://github.com/BirdMafia/Windows-Diagnostics-Toolkit) |
| Home Guardian | Secure, local-first home sensor hub with a phone dashboard | [IoT-Guardian](https://github.com/BirdMafia/IoT-Guardian) |
| Storm Risk | Tornado, hail and wind odds for any US address from NOAA data | [Tornado_Prediction_Model](https://github.com/BirdMafia/Tornado_Prediction_Model) |
| ShoeBae | Profit tracker for sneaker resellers | [ShoeBae](https://github.com/BirdMafia/ShoeBae) |

Built with [Astro](https://astro.build) as a static site: plain HTML and CSS, no client-side JavaScript,
automatic light and dark mode, and screenshots converted to responsive WebP at build time.

## Run locally

Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static site in dist/
npm run preview    # serve the build
```

## Edit content

| What | File |
| --- | --- |
| Name, headline, summary, contact links, jobs, skills | `src/data/profile.ts` |
| Projects, write-ups, screenshots, earlier work | `src/data/projects.ts` |
| Screenshots | `src/assets/projects/` |
| Colors and fonts | `src/styles/global.css` |

Each project in `projects.ts` gets its own page at `/projects/<slug>/` with the problem, what was built,
screenshots and what's next.

## Deploy

The repository is connected to Netlify (free tier). `netlify.toml` builds with `npm run build` and publishes
`dist/`. Every pull request gets a preview link, and merging to `main` updates the live site.
GitHub Actions runs the same build on every push and pull request.

## Legacy

The original React site is kept in [`legacy/`](legacy/) for reference. It is not built or deployed.
