# Tennect Website

Marketing website for Tennect, a tennis community app for finding players,
coaches and courts, organising matches, and scheduling tennis lessons.

## Languages

| Language | Home | Players | Lessons | For coaches | Guides |
| --- | --- | --- | --- | --- | --- |
| English | `/` | `/players` | `/tennis-lessons` | `/coaches` | `/guides` |
| Serbian | `/sr` | `/sr/igraci` | `/sr/treninzi` | `/sr/treneri` | `/sr/vodici` |
| Russian | `/ru` | `/ru/igroki` | `/ru/trenirovki` | `/ru/trenery` | `/ru/rukovodstva` |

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

The home, player, lesson, coach, guide library and five article pages in all three languages (30 pages) are statically generated during
`next build`. Search engines receive complete HTML without invoking a server
function on every page view. The project also includes localized metadata,
canonical and `hreflang` links, JSON-LD, Open Graph data, `robots.txt`, and a
localized sitemap.

Five concise guides use original iOS screenshots and a shared server-rendered layout:

- Starting tennis as an adult (`/start-tennis-as-an-adult`).
- Finding a tennis partner at your level (`/find-tennis-partner`).
- Choosing a tennis coach (`/find-tennis-coach`, preserving the original guide URL).
- Booking your first lesson (`/book-first-tennis-lesson`).
- Managing coaching availability and requests (`/manage-tennis-coaching`).

The library groups articles by audience and describes the same links in CollectionPage/ItemList JSON-LD.
Players links to finding a partner, Lessons to choosing a coach and booking a lesson,
and For coaches links to scheduling inside the availability section. Articles link
back to their feature and the library. The beginner guide leads to choosing a
coach, then booking a lesson. Every article includes an app download link.
Localized routes are defined in `app/audience-paths.ts`; translations live in
`app/i18n/tennis-guides-*.ts`, and screenshot mappings in `app/tennis-guides.ts`.
Language switching keeps visitors on the same topic. Player availability, privacy and news
screens appear inside feature dialogs instead of a separate gallery.
Each guide renders JSON-LD for its article and the two visible breadcrumbs.
The structured data uses the same localized titles, descriptions, screenshots,
and paths as the site. Tests check all fifteen guides in the initial HTML.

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

After consent, the site tracks page views, audience/feature/guide selections
(`select_content`), and clicks to the smart link or a store (`app_download_click`).
Page and click events include the canonical path, `locale`, `site_page` (including
the guide ID), and `content_group` (home, players, training, coaches or guides). Only the origin of
the referring site is passed; query strings and fragments are omitted.

In the matching GA4 property, mark `app_download_click` as a key event. Register
`site_page`, `locale`, `placement`, and `store` as event-scoped custom dimensions
for breakdowns. Filter by Session default channel group = Organic Search and
compare sessions with a download click against all sessions by landing page.
This measures intent, not installations. Report first opens separately using
`first_open` from the mobile app streams; a web click cannot confirm an install.
