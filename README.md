# Tennect Website

Marketing website for Tennect, a tennis community app for finding players,
coaches and courts, organising matches, and scheduling tennis lessons.

## Languages

| Language | Home | Players | Coaches |
| --- | --- | --- | --- |
| English | `/` | `/players` | `/coaches` |
| Serbian | `/sr` | `/sr/igraci` | `/sr/treneri` |
| Russian | `/ru` | `/ru/igroki` | `/ru/trenery` |

Each language has localized page content, metadata, structured data, FAQ
content, store badges, and search-engine language alternatives.

## Technology

- React 19
- Next.js 16 App Router
- TypeScript
- Tailwind CSS 4

## Local development

Node.js 22 is required.

```bash
npm ci
npm run dev
```

The local development server is available at `http://localhost:3000`.
Create `.env.local` only when you want local metadata to use a production-like
canonical URL:

```bash
SITE_URL=https://your-production-domain.example
```

## Validation

```bash
npm run build
npm run lint
npm test
```

## Project structure

```text
app/
  components/   Interactive website components
  i18n/         English, Serbian, and Russian content
  [locale]/     Localized routes
public/
  media/        Tennect screenshots, logos, and store badges
tests/          Server-rendering checks
```

## Rendering and SEO

The home, player, coach, and four guide pages in all three languages (21 pages) are statically generated during
`next build`. Search engines receive complete HTML without invoking a server
function on every page view. The project also includes localized metadata,
canonical and `hreflang` links, JSON-LD, Open Graph data, `robots.txt`, and a
localized sitemap.

Four concise guides use original iOS screenshots and a shared server-rendered layout:

- Finding a tennis partner at your level (`/find-tennis-partner`).
- Choosing a tennis coach (`/find-tennis-coach`, preserving the original guide URL).
- Booking your first lesson (`/book-first-tennis-lesson`).
- Managing coaching availability and requests (`/manage-tennis-coaching`).

The player page links to the first three guides; the coach page links to the fourth.
Each guide links to its relevant feature, the other guides, and the app download.
Localized routes are defined in `app/audience-paths.ts`; translations live in
`app/i18n/tennis-guides-*.ts`, and screenshot mappings in `app/tennis-guides.ts`.
Language switching keeps visitors on the same topic. Existing feature cards and
gallery dialogs remain intact; the full guides are not duplicated on audience pages.
Each guide renders JSON-LD for its article and the two visible breadcrumbs.
The structured data uses the same localized titles, descriptions, screenshots,
and paths as the site. Tests check all twelve guides in the initial HTML.

## Deployment

The project is a standard Next.js application ready for Vercel:

- Framework preset: `Next.js`
- Production branch: `main`
- Root directory: repository root
- Node.js version: `22.x`
- Build and output settings: use Vercel defaults

Vercel's `VERCEL_PROJECT_PRODUCTION_URL` is used automatically for canonical,
Open Graph, robots, and sitemap URLs. Set `SITE_URL` in Vercel only when a
specific custom domain should always be canonical. Ensure **Automatically
expose System Environment Variables** is enabled in Vercel; otherwise define
`SITE_URL` explicitly.

## Analytics

Google Analytics 4 is integrated with consent-controlled loading. The
production Measurement ID is `G-L434P285VX`; it can be overridden with:

```bash
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-L434P285VX
```

The site tracks page views after consent, feature and gallery detail openings
with `select_content`, and App Store actions with `app_download_click`.
