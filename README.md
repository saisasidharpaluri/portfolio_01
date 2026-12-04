# Sai Sasidhar Paluri: Portfolio

Personal portfolio built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4** and **TypeScript**. Everything is statically generated.

## Pages

| Route | What it shows |
|---|---|
| `/` | Hero with key numbers, experience, featured projects, skills, achievements, contact |
| `/projects` | All projects with category filter and search (featured + earlier work) |
| `/projects/[slug]` | Case study per project: highlights, results, stack, source and demo links |
| `/about` | Education, coursework, certifications, skills, achievements, leadership and sports |
| `/resume` | Role-specific resume PDFs (AI Engineer, AI Inference Engineer, Software Engineer) |
| `/contact` | Redirects to the contact section on the home page |

Also included: `sitemap.xml`, `robots.txt`, a generated Open Graph image, JSON-LD structured data, a skip link, and a custom 404 page.

## Project structure

```
src/
  app/          routes, layout, sitemap, robots, Open Graph image
  components/   Navbar, Footer, Hero, ProjectCard, ProjectBrowser, ...
  data/         profile.ts, about.ts, projects.ts  <- all content lives here
  lib/site.ts   site URL helper
public/         profile photo and resume PDFs
```

## Updating content

All text, numbers and links are in `src/data/`. You should not need to edit page components for routine updates.

- **Profile, links, hero numbers:** `src/data/profile.ts`
- **Experience, education, skills, achievements, resumes:** `src/data/about.ts`
- **Projects:** `src/data/projects.ts` (set `featured: true` to show a project on the home page)
- **Photo:** replace `public/my_photo_2.jpeg`
- **Resumes:** replace the PDFs in `public/` and keep the file names listed in `src/data/about.ts`

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
npm run start
```

## Deployment

Deploys to Vercel with no configuration. To set the canonical URL used by the sitemap and social previews on another host, set `NEXT_PUBLIC_SITE_URL` (for example `https://example.com`).

## License

MIT
