# Dale BAO — Portfolio

Personal portfolio of **Dale BAO** (Théo BAO in French), Java back-end engineer and Master MIAGE student. The site is bilingual (English / French).

**Live:** https://dale-bao.github.io/

## Stack

Next.js 16 · React 19 · Tailwind CSS · GSAP / Motion · 3D keyboard via `@chibi3d/runtime`

## Development

```bash
corepack enable
pnpm install
pnpm dev          # http://localhost:3000
```

## Deployment (GitHub Pages)

Each push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). The workflow builds a static export (`STATIC_EXPORT=true`) and publishes the `out/` folder to GitHub Pages. In a repo named `<user>.github.io` the site is served from the root; in any other repo it is served under `/<repo>/`.

To build the same static export locally (PowerShell):

```powershell
$env:STATIC_EXPORT="true"; $env:NEXT_PUBLIC_BASE_PATH="/resume"; pnpm build
```

## Credits

Built on the open-source template [3d-portfolio](https://github.com/Naresh-Khatri/3d-portfolio) by Naresh Khatri, under the MIT License (see [LICENSE](LICENSE)).
