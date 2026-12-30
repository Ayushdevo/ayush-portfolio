# Ayush Tiwari — Portfolio

Minimalist light editorial portfolio built with **Next.js 16**, **React 19**, **Tailwind CSS v4**, and **TypeScript**, engineered for **AI, LLM Engineering, Data Science, and AI/Data Consulting** recruiters and hiring leaders.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Development Toolkit & Automated Checks

```bash
npm run dev              # Local dev server (http://localhost:3000)
npm run lint             # ESLint (React 19 + Next.js rules)
npm run typecheck        # TypeScript strict check (tsc --noEmit)
npm test                 # Unit tests for Drift, Eval Audit, RAG/RRF & JD Matcher
npm run audit:portfolio  # Policy, SEO JSON-LD, route & pre-deploy checks
npm run verify           # Run all checks together
npm run build            # Production Next.js build
```

### AI-Agent & Machine-Readable Endpoints

- **`/llms.txt`** — Structured plain-text dossier following the `llmstxt.org` convention so AI assistants accurately summarize your work without hallucinating.
- **`/llms-full.txt`** — Expanded plain-text dossier including full case-study architecture, engineering rigor, results, and known limitations.
- **`/api/dossier`** — Read-only JSON API supporting `?section=`, `?category=`, and `?q=` filters (`curl <your-domain>/api/dossier?section=projects`).
- **`/api/health`** — Health and live corpus statistics endpoint (portfolio counts + RAG index stats).
- **`/api/projects/[slug]`** — Single case-study JSON endpoint with `404` handling.
- **`/api/rag?q=...&mode=hybrid&topK=3`** — Read-only Hybrid RAG (BM25 + RRF) retrieval & trace endpoint.
- **`/api/match?q=...`** — Read-only job description & role alignment endpoint.
- **`/feed.xml`** — RSS 2.0 feed listing case studies and upstream open-source contributions.
- **`/contact.vcf`** — Downloadable RFC 6350 vCard for instant recruiter contact import.
- **`/resume`** — Single-click role-tailored Resume Generator (**AI/LLM Engineer**, **AI & Data Consultant**, **Data Scientist/ML**) with PDF print, LaTeX (`.tex`), Markdown (`.md`), JSON Resume (`.json`), and ATS plain-text copy.
- **`/brief`** — Print-optimized 1-page Executive Dossier for forwarding to hiring leaders.
- **`.github/workflows/ci.yml`** — GitHub Actions CI running lint, typecheck, engine unit tests, portfolio audit, and production build on every push & PR.

## Production Check

```bash
npm run lint
npm run build
```

## Single Source of Truth

All bio copy, target roles, projects, case studies, open-source contributions, capabilities, and links live in:

- [`src/data/portfolio.ts`](src/data/portfolio.ts)

### Before Deploying (Quick Checklist)

1. **Confirm education & experience:** Check `EXPERIENCE_NOTE` in `src/data/portfolio.ts` (exact degree title, graduation year, and internships/research roles).
2. **Verify external PR links:** Keep `OPEN_SOURCE_CONTRIBUTIONS` in `src/data/portfolio.ts` updated with exact merged PR URLs.
3. **Update domain if changed:** Keep `SITE.siteUrl` in `src/data/portfolio.ts` aligned with your live domain (used across Open Graph metadata, `sitemap.xml`, `robots.txt`, `feed.xml`, `llms.txt`, and `/api/dossier`).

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
