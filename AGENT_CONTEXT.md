# Agent Context

This is Logan Ponik's static Astro 5 portfolio. README.md describes the content model and publishing rules.

## Working rules

1. Preserve the static-first architecture and semantic HTML; no browser JavaScript is needed for content or navigation.
2. Edit personal copy in `src/data/site.ts` and project content in `src/content/work/*.md`. The typed collection is defined in `src/content.config.ts`.
3. Keep `astro.config.mjs`, `site.url`, `CNAME`, and `public/robots.txt` aligned with `https://loganponik.com`.
4. Preserve visible keyboard focus, the skip link, old home anchors, reduced-motion behavior, and both existing résumé asset paths.
5. Publish only verified project content. Distinguish source code from execution evidence, and historical AWS validation from a currently running deployment. Never fabricate a recovery trace or performance claim.
6. Keep homepage selection capped at three case studies and two experiments. Show them in one continuous list, without a separate More work section. The archive contains all published, nonempty entries; drafts are excluded from routes and sitemap.
7. Run `npm run build` before handoff. No formatter, linter, or test runner is configured.
8. Deployment is a separate decision. Pushes to `main` trigger Pages. The redesign branch is based on local `v2`; remote main has newer commits than local main. Preserve those changes when preparing a merge.
9. Keep project pages simple. Use a short description, links, an optional figure, and concise text. Do not add Role, Context, or Tools blocks, Result and Output callouts, or image captions.
10. Show the name above education and certifications. Keep the About paragraph focused on experience and interests.
11. Images are not clickable. Use project titles and text links for navigation.
12. Use locally hosted Geist for headings and body text, and JetBrains Mono for the terminal wordmark, metadata, and code.
13. Do not display a resume link. Project entries have a title, one sentence of description, and a short technology list. Do not display project numbers or labels such as experiment or case study.
14. Use faint clusters of hexadecimal fragments across the full page height. Animate each character independently with varied timing and brightness, rather than pulsing entire clusters together. Some characters should cycle through different hex values. Keep a cluster beside the hero, protect text with local fades, and reduce density on mobile. Disable animation for reduced motion. Do not add honeycomb patterns, repeating tiles, or glow.
15. The wordmark links to `/`, without a `#top` fragment or a separate home route. The Work navigation link opens `/work/`. Keep the Contact heading above Email, GitHub, and LinkedIn links at the bottom left, without a description or other footer copy.
