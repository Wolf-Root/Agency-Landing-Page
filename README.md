# Agency Landing Page

A Responsive React + TypeScript landing page built with Vite, Tailwind CSS, and modern front-end tooling.

## Overview
![Screenshot](public/Screenshot.png)

This project is an agency landing page featuring:

- Header navigation with a responsive layout
- Hero section with call-to-action elements
- Service and testimonials sections
- Team showcase and newsletter signup
- Footer with link structure

## Technology stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- ESLint
- Motion library for animations

## Project structure

- `src/App.tsx` — App shell and page layout
- `src/main.tsx` — React app entry point
- `src/index.css` — global styles and Tailwind imports
- `src/components/header` — header and navigation components
- `src/components/footer` — footer component
- `src/components/sections` — page sections like Hero, Service, Testimonials, Our Team, Newsletter

## Scripts

Use the following commands in the project root:

- `npm install` — install dependencies
- `npm run dev` — start Vite development server
- `npm run build` — build the production bundle
- `npm run preview` — preview the production build locally
- `npm run lint` — run ESLint across the project

## Getting started

1. Clone the repository.
2. Install dependencies:

```bash
npm install
```

3. Start the local development server:

```bash
npm run dev
```

4. Open the URL shown in the terminal to view the landing page.

## Build for production

```bash
npm run build
```

## Preview production build

```bash
npm run preview
```

## Notes

- Tailwind CSS is configured via `@tailwindcss/vite` and utility classes in the JSX markup.
- The project uses `@vitejs/plugin-react` for React support.
- Update the component files under `src/components` to adjust layout, text, images, and styling.
