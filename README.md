# Ariana Web Solutions

Responsive digital-agency website, built with React 19, TypeScript, Vite and Lucide icons. Supports English, Pashto, Dari and Urdu, persistent language choice, RTL layout, selected portfolio demos, an accessible FAQ and a WhatsApp inquiry form.

## Development
- `npm ci`
- `npm run dev`
- `npm run build` checks TypeScript and produces a deployable static site in `docs/`.

## GitHub Pages
Set Settings → Pages → Deploy from a branch → main → /docs. The build uses relative paths.

## Configuration
- Edit language content and portfolio projects in `src/content.ts`.
- Edit the WhatsApp number in `src/main.tsx`.
- Edit the visual theme in `src/style.css`.
- Rebuild and commit the `docs/` output after each change.

The website uses no backend, database, analytics or payment service. The contact form prepares a WhatsApp message and does not submit information to a server. Projects are clearly identified as demonstrations. The hero illustration is generated; portfolio images are optimized local copies of the two existing project images and the restaurant demonstration food photograph (https://images.unsplash.com/photo-1512058564366-18510be2db19). Verify business details, links and translations before commercial use. A Node/PostgreSQL backend may be added separately later for dynamic functionality.
