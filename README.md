This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Sanity content & realtime

Projects, posts and site media are managed in Sanity Studio at `/studio/`.

Environment variables (`.env.local` locally, project settings on Vercel):

```bash
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=
SANITY_REVALIDATE_SECRET=        # shared secret for the revalidation webhook
# Analytics: Vercel Analytics is enabled via @vercel/analytics (no GA env var needed).
```

### Project pages

- `/projects/` lists every published `project` document.
- `/projects/[slug]/` renders the case study (video upload, external video link,
  cover image, delivered scope and capabilities).
- `/work/` keeps the long-form dossiers and links to each project page.

The homepage "Our Projects" section shows the three highest-ranked projects
(`order` 1–3 in Sanity) and links to `/projects/` for the full list. Each card's
"Explore Project" button opens the optional **Live project URL** field in a new
tab; when that field is empty it falls back to the project's case study page.
Uploaded project videos autoplay, muted and looped on both the homepage and the
case study page — no separate play button is shown.

`getProjects` / `getProject` are cached under the `projects` cache tag, while the
page bodies use `sanityFetch` so an open browser updates the moment a document is
published (`<SanityLive />` in `app/layout.tsx`).

### Revalidation webhook

The route `app/api/revalidate` expires the `projects` and `posts` cache tags and
the core content paths. Sanity calls it whenever a `project` or `post` document
changes.

- URL: `https://<your-domain>/api/revalidate/`
- Method: `POST`
- Header: `x-webhook-secret: $SANITY_REVALIDATE_SECRET`
- Filter: `_type in ["project", "post"]`

For local testing, `POST` to `http://localhost:3000/api/revalidate` with the same
header. The webhook only works in production once `SANITY_REVALIDATE_SECRET` is
set on the deployment.

# official-web
