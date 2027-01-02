# Sanjid Sabab Mahi — Editorial Portfolio

A long-form academic, leadership and community-service portfolio. Built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, GSAP and React PDF.

## Features
- Chapter-based storytelling, academic timeline, honors, leadership and five NGO initiative chapters.
- Original portrait, certificates and résumé; certificate preview and lazy-loaded PDF viewer.
- Times New Roman typography, forest-green theme, persistent day/night toggle.
- Responsive layouts, scroll progress, scroll reveals, parallax, cursor highlight, footer marquee and back-to-top navigation.
- Reduced-motion support and keyboard-accessible native dialogs.

## Installation
Use Node.js 24 and pnpm 11 (the original project specifies pnpm 11.25.0).

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm build
pnpm preview
```

Deploy the `dist` directory to Netlify using `pnpm build` as the build command.

## Structure
`src/components` contains UI features, `src/data` contains existing profile data, `src/assets` contains original images and PDFs, and `src/style.css` contains the theme and responsive rules. `public` contains the logo.

## Contributing
Create a feature branch, keep content factual, use arrow-function components, reuse existing design tokens, test keyboard navigation and reduced motion, and run `pnpm build` before opening a pull request.

## Content and verification notes
The green palette is provisional; the NGO stylesheet was not available for exact matching. The uploaded project does not contain NGO activity photos, so initiative chapters use decorative vector illustrations rather than invented documentary images. The original Space Olympiad record has a name spelling and award discrepancy with the Astrophysics Olympiad record; verify these before publication. The original résumé and certificates are retained; review them for private information before publishing. Dependency installation and browser testing are required locally.
