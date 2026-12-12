# pithias.com

The website of PITHIAS Technologies, built with [Astro](https://astro.build) and hosted on Firebase Hosting.

English is the default language (`/`); Japanese lives under `/ja/`.

## Editing text

Page text is in Markdown, one file per page and language:

```
src/text/en/<page>.md
src/text/ja/<page>.md
```

The top page (`home.md`) keeps its text in the frontmatter.

## Local preview

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

## Deploy

Pushes to `main` are deployed to Firebase Hosting by GitHub Actions.
Old URLs from the previous site are redirected in `firebase.json`.

## Notes

- No cookies, no cookie-based analytics. Analytics: Cloudflare Web Analytics (cookie-free), enabled only when `PUBLIC_CF_BEACON_TOKEN` is set.
- No secrets belong in this repository.
