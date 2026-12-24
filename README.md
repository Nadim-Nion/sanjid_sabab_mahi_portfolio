# Sanjid Sabab Mahi

A single-page academic portfolio showcasing Sanjid’s competition results, education, and leadership experience. Visitors can preview certificates and download the original files or a PDF résumé.

## Features

- Responsive navigation connects Home, Honors, Education, Leadership, and Certificates.
- Honors highlights three achievements. Certificates shows the full collection.
- Each certificate opens in a dialog with a page preview and a download button. Press Escape to close it.
- Light and dark modes remember the visitor’s choice in `localStorage`.

## Technologies

| Area | Tools |
| --- | --- |
| Interface | React 19 and TypeScript |
| Styling | Tailwind CSS 4, Lucide React icons, Manrope and Space Grotesk fonts |
| Animation | Framer Motion and GSAP |
| Development and builds | Node.js 24, pnpm 11 and Vite 7 |

## Install and run locally

Install **Node.js 24** and **pnpm 11**. Clone or extract the project, then open a terminal in the folder containing `package.json`. The site requires no external services, API keys, or environment variables.

Check that the version numbers start with `24` and `11`, respectively.

```sh
node --version
pnpm --version
```

Install the versions pinned in `pnpm-lock.yaml` and start the development server.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the local URL printed by Vite. Press Ctrl+C to stop the server.

## Update the portfolio

| Content | Where to edit |
| --- | --- |
| Education | Edit `schools` in [src/data/index.ts](src/data/index.ts). Keep each row in the order year, institution, qualification, GPA, subjects. |
| Honors | Reorder `records` in the same file. The first three entries appear in Honors. |
| Leadership | Edit [src/components/Leadership.tsx](src/components/Leadership.tsx). |
| Résumé | Replace `src/assets/Sanjid_Sabab_Mahi_Resume.pdf` using the same filename and capitalization. |

### Add a certificate

1. Save a page preview and the original PDF in `src/assets/`. Replacing a PDF also requires updating its preview image separately.
2. Import both files in `src/data/index.ts`. Copy an existing object in `records` and update its `title`, `award`, `date`, and `description`.
3. Set `image` to the preview import and `file` to the PDF import. For a WebP-only certificate, use the same WebP import for both fields.
4. Open the certificate and download it to verify that the preview and original match.

## Build and deploy

```sh
pnpm build
pnpm preview
```

The build runs TypeScript checks and generates the static site in `dist/`. Open the preview URL printed by Vite to review that build. Rebuild after source changes to refresh the preview.

For a Git-connected static host, use Node.js 24 and pnpm 11 with these settings.

| Setting | Value |
| --- | --- |
| Install command | `pnpm install --frozen-lockfile` |
| Build command | `pnpm build` |
| Publish directory | `dist` |

For manual deployment, upload the contents of `dist/` with `index.html` at the site root. Check the résumé and certificate downloads on the published site.

## Contributing

1. Fork the repository if needed, then create a branch with `git switch -c feature/short-description`.
2. Keep changes focused. Use arrow function components in `src/components/` and keep shared portfolio data in `src/data/index.ts`.
3. Run `pnpm build` and `pnpm preview`. Check mobile and desktop navigation, both themes after a reload, certificate previews, and downloads.
4. Commit your changes and push the branch. Exclude `node_modules/`, `dist/`, and `.env`.
5. Open a pull request describing what changed and how you tested it. Include mobile and desktop screenshots for visual changes.
