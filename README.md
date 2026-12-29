# Ayush Tiwari — Portfolio

Minimalist light editorial portfolio built with **Next.js 16**, **React 19**, **Tailwind CSS v4**, and **TypeScript**, engineered for AI/ML & Software Engineering recruiters and hiring managers.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Check

```bash
npm run lint
npm run build
```

## Single Source of Truth

All bio copy, target roles, projects, case studies, open-source contributions, capabilities, and links live in:

- [`src/data/portfolio.ts`](src/data/portfolio.ts)

### Before Deploying (Quick Checklist)

1. **Add your resume PDF:** Place your latest resume at `public/resume.pdf` so the **Resume** button in the header and hero downloads cleanly.
2. **Confirm education & experience:** Check `EXPERIENCE_NOTE` in `src/data/portfolio.ts` (exact degree title, graduation year, and any internships/research roles).
3. **Verify external PR links:** Update `google-deepmind/optax`, `evidentlyai/evidently`, and any other OSS entries in `OPEN_SOURCE_CONTRIBUTIONS` with exact PR URLs so recruiters can click straight to merged code.
4. **Update domain:** Set `SITE.siteUrl` in `src/data/portfolio.ts` to your new live domain (used by Open Graph metadata, `sitemap.xml`, and `robots.txt`).
5. **Remove `README.md` / draft notes:** Make sure no placeholder comments remain in `src/data/portfolio.ts`.

## Sunsetting `ayushtiwari.tech`

1. **Back up** any old content, analytics, or resume PDFs from the previous deployment before tearing it down.
2. **Disconnect the old host** (Vercel / Netlify / GitHub Pages / Render) from the old repository and remove the custom domain binding.
3. **Choose what to do with the domain:**
   - **Recommended if still renewing:** Set a permanent **301 redirect** from `ayushtiwari.tech` (and `www.ayushtiwari.tech`) to your new domain so old resume PDFs, GitHub READMEs, and LinkedIn links keep working.
   - **If retiring completely:** Remove `A` / `CNAME` DNS records at your registrar and disable auto-renewal.
4. **Update external profiles:**
   - GitHub profile (`Ayushdevo`) bio & pinned README
   - LinkedIn contact info & featured section
   - Kaggle profile & resume PDF header
