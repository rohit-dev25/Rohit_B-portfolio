# Rohit S Banakar — Portfolio (React + Tailwind CSS)

A simple, clean personal portfolio built with React (Vite) and Tailwind CSS.

## Run it locally

```bash
npm install
npm run dev
```

Open **http://localhost:5173**.

## Build for production

```bash
npm run build
```

This outputs a static site into `dist/` — plain HTML/CSS/JS, no server required.

## Editing your content

Everything — name, summary, experience, projects, skills, education,
certifications, and contact info — lives in one file: `src/App.jsx`.
Edit the arrays at the top (`EXPERIENCE`, `PROJECTS`, `SKILLS`,
`EDUCATION`, `CERTS`) and the page updates automatically.

Don't forget to swap in your real GitHub/LinkedIn links in the Contact
section.

Colors and fonts can be tweaked in `tailwind.config.js` (the `accent`
color) and `index.html` (the Google Font link).

## Sharing a live link

This is a static site, so the simplest free hosts are **Vercel** or
**Netlify**:

1. Push this folder to a GitHub repository.
2. On [vercel.com](https://vercel.com) (or netlify.com), import the repo.
3. Build command: `npm run build` — Output directory: `dist`
4. Deploy — you'll get a public URL like `https://your-name.vercel.app` to share.

No environment variables or backend setup needed — it's just static files.
