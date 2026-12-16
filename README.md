# Logan Ponik portfolio

A static Astro 5 site with plain CSS, local fonts, and Markdown project pages. Content and navigation work without JavaScript.

## Commands

The project uses npm and Node 20. Astro 5.18 supports Node 18.20.8, ^20.3.0, or >=22.

| Command | Purpose |
| --- | --- |
| `npm ci` | Install dependencies from the lockfile. |
| `npm run dev` | Start the development server on port 3001. |
| `npm run build` | Generate the static site and sitemap in `dist/`. |
| `npm run preview` | Serve the build locally. |
| `npx tsc --noEmit` | Check TypeScript files. |
| `git diff --check` | Check the diff for whitespace errors. |

## Source files

| Path | Contents |
| --- | --- |
| `src/data/site.ts` | About, experience, contact links, and homepage metadata. |
| `src/content/work/*.md` | Project metadata and Markdown text. |
| `src/content.config.ts` | Project schema. |
| `src/data/work.ts` | Publication rules and homepage selection. |
| `src/pages/work/` | Archive and project page templates. |
| `src/layouts/BaseLayout.astro` | Shared navigation, footer, and document metadata. |
| `src/styles/global.css` | Colors, typography, and responsive layout. |
| `public/assets/work/` | Terris screenshot and Terraform diagram. |
| `src/components/TerminalTexture.astro` | Hexadecimal background clusters. |
| `public/fonts/` | Geist and JetBrains Mono files and licenses. |

The background uses distinct hexadecimal clusters across the full document height at up to 9% opacity. Each character flickers independently over a varied 3.6–9.1 second cycle. Some also cycle through different hex values using CSS. Animation is disabled for reduced motion. Local fades protect text, and mobile uses fewer fragments. The texture has no glow or repeating tile.

## Publication rules

A project appears when `published` is `true` and its Markdown body contains text. Each project has a unique, explicit `slug`.

`selectionOrder` controls homepage selection. The homepage shows at most three case studies and two experiments. The archive shows every published project. Experiments use `kind: experiment` and the same Markdown format as case studies.

Images, demo URLs, and code URLs are optional. Related links resolve to published projects. Images are not clickable. Project titles and text links open project pages.

The wordmark links to the root page (`/`). The home anchors are `#projects`, `#about`, `#contact`, and `#experience`. External links open in the same tab. Both original resume assets remain available, including `/assets/LoganPonik.pdf`, but the site has no resume link. Project entries show a title, one-sentence description, and short technology list, without numbers or project-type labels.

## Deployment

The canonical host is `https://loganponik.com/`. The www address redirects there. `CNAME`, `astro.config.mjs`, `site.url`, and `public/robots.txt` use that host.

Pushes to `main` trigger `.github/workflows/deploy.yml`. The workflow also accepts manual dispatch. This branch has not been deployed.

The redesign branch is `redesign/selected-work`, based on local `v2` at `4cadc7a`. As checked on December 16, 2026, the [latest successful Pages run](https://github.com/lponik/personal_portfolio/actions/runs/36370157316) deployed remote `main` at `5a23db4`. Local `main` is older, at `c343445`. A merge must preserve the newer remote changes.

## Project evidence

Project pages link to source files at specific commits. The Terris screenshot was captured on December 16, 2026. The Terraform deployment was validated in AWS, then destroyed. Rocky has health-check scripts but no published recovery trace. Research++ includes saved review output with unresolved evidence gaps.

The Terraform diagram is copied from the [source SVG at commit `68ab5a5`](https://github.com/lponik/terraform-arch/blob/68ab5a53bfb46c1810cdda5bb7ef16d0e969d1ae/docs/architecture/aws-resilient-web-service.svg). The case study uses documentation from the same commit.

Screenshots and check reports are in the ignored `artifacts/review/` directory. LinkedIn blocks automated requests, so its existing profile URL has not been independently verified.
