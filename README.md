# Gray Heating and Air LLC — Website

Marketing website for Gray Heating and Air LLC, an HVAC company in New Albany, Mississippi.

Built with Next.js 16 (App Router, Cache Components), TypeScript, Tailwind CSS 4 and Lucide icons.
Every page is statically prerendered.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build
npm run lint
```

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Home: hero, services, why choose us, emergency band, work preview, residential & commercial, reviews, service area, request form, final CTA |
| `/services` | All services with jump links |
| `/services/[slug]` | One page per service (7), with Service + Breadcrumb structured data |
| `/about` | Company overview |
| `/our-work` | Filterable photo gallery with lightbox |
| `/reviews` | Google rating and reviews |
| `/contact` | Service request form, FAQ, map |
| `/api/service-request` | Form endpoint (see below) |

Also generated: `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, the Open Graph image, and the icons.

## Where content lives

All business content is plain data in `src/lib/`. Edit these files, not the components.

- **`site.ts`**: name, phone, address, links, and the Google rating and review count.
- **`services.ts`**: the service list, its copy and its SEO text. Each service has a `source` field:
  - `facebook`: repair, installation and maintenance of heating and air, as stated on the company's Facebook page.
  - `brief`: listed in the project brief. **Confirm these with the owner before launch** and delete any the company doesn't offer.
- **`reviews.ts`**: starts empty on purpose. Paste genuine reviews word for word, each with a link to its source. Review cards appear automatically once the list has entries.
- **`gallery.ts`**: gallery photos. All of them are currently `representative: true` stock photos. Replace them with real job photos and set the flag to `false`. The "representative" labels and notices disappear on their own once no stock photos remain.

## Service request form

The form validates input in the browser and on the server, and includes a honeypot field for spam.
Set **one** delivery method in your environment:

- **Email via Resend**: `RESEND_API_KEY`, `SERVICE_REQUEST_TO_EMAIL`, `SERVICE_REQUEST_FROM_EMAIL`
- **Webhook**: `SERVICE_REQUEST_WEBHOOK_URL`. Each request is POSTed to it as JSON (works with Zapier, Make, a CRM or Google Apps Script).

If neither is set, or delivery fails, the form **never pretends the request was sent**. The visitor's
details stay in the form, and they get three options: call, send the request as a pre-filled text
message, or copy the details.

## Before launch — needs confirmation from the owner

- [ ] **Address.** The site uses 900 W Bankhead St (from the brief and Facebook). Some directories (Yelp, MapQuest) list 106 Ponderosa Dr. Confirm which address is current.
- [ ] **Services.** Confirm the `brief` services in `services.ts`: refrigerant leak repair, duct and insulation, and commercial.
- [ ] **Text messages.** The form fallback offers "Send as Text" to (662) 317-9930. Confirm that number can receive texts, or remove that button.
- [ ] **Reviews.** Add real Google reviews to `reviews.ts`, and keep the rating and count in `site.ts` up to date.
- [ ] **Photos.** Replace the stock photos with the company's own job photos.
- [ ] **Logo.** The mark was extracted from a small Facebook profile image. A high-resolution or vector logo file would make it sharper.
- [ ] **Hours, 24/7 or emergency service, financing, maintenance plans, licensing.** None of these appear on the site because none could be verified. Add them only if the company confirms them.
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the production domain.
- [ ] Set up form delivery (see above).

## SEO notes

- Every page has its own title, description and canonical URL. Titles and copy target the local
  search phrases from the brief (HVAC New Albany MS, AC repair New Albany, and so on).
- Structured data is `HVACBusiness` (a LocalBusiness subtype) with an offer catalog, plus `Service` and
  `BreadcrumbList` on the inner pages. The Google star rating is **not** included in the markup:
  Google's guidelines don't allow a business to mark up ratings from a third-party site about itself.

## Photo credits

The stock photography is from Unsplash under the Unsplash License. The photographers are credited on `/our-work`.
