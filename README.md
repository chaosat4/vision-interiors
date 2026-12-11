# Vision Interiors

Portfolio website for Vision Interiors, an architecture and interior design company in Noida. Built with Next.js (App Router), React, TypeScript, and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build && npm run start
```

## Managing content

- Projects: see [PROJECT_CONTENT_GUIDE.md](PROJECT_CONTENT_GUIDE.md).
- Gallery: drop images in `public/gallery` (see the README there).
- Site-wide copy, team, testimonials, and contact details: `content/content.ts` and `content/contact/contact.ts`.

## Contact form email

The contact form posts to `/api/contact`. See `.env.example` for the environment variables that enable email delivery.
