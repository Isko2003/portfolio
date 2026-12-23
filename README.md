# ISKO portfolio
React, TypeScript, Vite, Tailwind CSS, Motion, React Hook Form, Zod.

## Run
`npm install`, then `npm run dev`. Production: `npm run build`, `npm run preview`.

## Deploy (Netlify)
Build command `npm run build`, publish directory `dist`. No environment variables.
Enable **Forms → form detection**, redeploy, send a test message and confirm it appears under Forms. Add an email notification there. The form intentionally shows an error in local development.

## Add a project
Edit `src/data/projects.ts`. For a screenshot, put it in `public/` and set `image: '/name.webp'`.
QueueLess: add its `live` URL and `tech`, then set `published: true`.

## To do after the domain is final
Add a canonical URL, `og:url`, `og:image` and `sitemap.xml`.
