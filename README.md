# Vikash Raj — Portfolio

Personal portfolio built with Next.js 16 (App Router, Cache Components), Tailwind CSS v4 and MDX. It deploys for free on Vercel.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (run before pushing)
```

## Where to edit content

| What | File |
| --- | --- |
| Name, tagline, links, metrics, about, experience, skills, education | `data/profile.ts` |
| Project cards + blog list (titles, summaries, tags, GitHub links) | `lib/content.ts` |
| Case-study bodies | `content/projects/*.mdx` |
| Blog post bodies | `content/blog/*.mdx` |
| Resume PDF | `public/Vikash_Raj_Resume.pdf` |

**Add a blog post or project:** create the `.mdx` file, add its metadata to `lib/content.ts`, and register its loader in `lib/mdx-loaders.ts`.

MDX can use `<Pipeline steps={[...]} />`, `<Metrics items={[...]} />` and `<Note>…</Note>` (see `components/Pipeline.tsx`).

## Contact form

The form uses [Web3Forms](https://web3forms.com), which is free. Enter your email there to get an access key, then:

- local: create `.env.local` with `NEXT_PUBLIC_WEB3FORMS_KEY=your-key`
- Vercel: Project → Settings → Environment Variables → add the same key, then redeploy

Without a key, the form falls back to opening the visitor's email client.

## Deploy to Vercel (free)

1. Push this repo to GitHub (e.g. `github.com/Vikashbaba123/portfolio`).
2. Go to [vercel.com](https://vercel.com), **sign up with GitHub** (Hobby plan, free).
3. **Add New → Project → Import** the `portfolio` repo. The framework is auto-detected as Next.js.
4. Add the env var `NEXT_PUBLIC_WEB3FORMS_KEY`, then click **Deploy**.
5. Your site is live at `https://<project-name>.vercel.app`. To get `vikashraj.vercel.app`, name the project `vikashraj` (or rename it under Settings → General).
6. If the final URL differs, update `siteUrl` in `data/profile.ts` (used for SEO, sitemap and OG tags).

Every `git push` to `main` redeploys automatically.

### Custom domain (optional, later)

Buy a domain (e.g. `vikashraj.dev` from Namecheap, Cloudflare or Vercel), then go to Vercel → Project → Settings → Domains → Add, and follow the DNS instructions. HTTPS is automatic.
