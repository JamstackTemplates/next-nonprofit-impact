# Open Hands Foundation

A static Next.js site for **Nonprofit Impact**, a Jamstacks gallery template. Open Hands Foundation,
its contact details, stories and figures are fictitious. The design uses original inline SVG
illustrations, paper and ink textures, and self-hosted [Bowlby One](https://www.npmjs.com/package/@fontsource/bowlby-one),
[Lato](https://www.npmjs.com/package/@fontsource/lato) and [Gloria Hallelujah](https://www.npmjs.com/package/@fontsource/gloria-hallelujah).
The npm packages include the SIL Open Font License.

## Local preview

Use Node 24 or later and npm.

```sh
npm ci
npm run dev
```

To serve the production static export, run `npm run check` and then `npm start`. The site,
including its pages and fonts, builds from this checkout. The Contact map and the optional
Jamstacks form load from their respective providers in the browser.

## Pages and copy

| Page | Edit this file | Copy and sections |
| --- | --- | --- |
| Home | `app/page.tsx` | Mission and values, program and impact headings, story, volunteer and giving links |
| Programs | `app/programs/page.tsx` | Cover, chapter labels and referral call to action |
| Impact | `app/impact/page.tsx` | Report cover, section headings and methodology |
| Volunteer | `app/volunteer/page.tsx` | How it works, noticeboard, orientation and hub copy |
| Give | `app/give/page.tsx` | Giving guide headings, pledge link wording and call to action |
| Contact | `app/contact/page.tsx` | Cover, letter headings and message suggestions |
| 404 | `app/not-found.tsx` | Error heading and recovery links |

Edit the named components' children in page order, for example `<Heading>Four ways we show up</Heading>`.
The backing components own markup, layout and interactions. Shared fields are kept in the files below.

## Shared content

| File | Fields |
| --- | --- |
| `content/business.ts` | Homepage headline and introduction, email, phone, service area, hub address, directions, opening schedule and enquiries. |
| `content/programs.ts` | Each program's stable fragment `id`, `name`, `summary`, `serves`, `schedule`, `location`, motif `icon` and spot-colour `accent`. |
| `content/impact.ts` | `reportYear`, `stats` with whole-number `value`, `label`, optional `unit`, `period`, `headline` and `programId` (null for organisation-wide figures), `allocation` in whole `cents` totalling 100, and `milestones` with `month` as YYYY-MM, `title` and `detail`. |
| `content/stories.ts` | Each story's `id`, `programId`, fictitious first `name`, `quote`, `story` and `featured`. Flag exactly one story. |
| `content/volunteer.ts` | `roles` with `title`, `programId`, `commitment`, `when`, `minimumAge`, `skills`, `openSpots` and `summary`. Edit `orientationSchedule` for each orientation's `id`, local `date` (YYYY-MM-DD), `start` and `end` (HH:MM, same day). |
| `content/giving.ts` | `levels` with whole US dollar `amount`, `provides` and `programId`, `ways` with `title`, `how` and `action`, and `faq` with `question` and `answer`. |
| `lib/structured-data.ts` | NGO, area served and hub hours markup derived from business content. |
| `app/tailwind.input.css`, `components/print-art.tsx` | Theme tokens, print styles, textures and artwork. `app/icon.svg` and `public/og.png` provide the favicon and fixed social artwork. |

The Jamstacks setup form fills in the organisation details when the site is created. To edit them
later, update the name, search description and time zone in `site.config.json`, and the hero copy,
contact details, address and hours in `content/business.ts`. Keep the five address lines in order
and leave the region or postcode line empty if needed. An empty phone, service area, address or
schedule hides that detail. Review sample programs, figures and stories before using the site live.

IDs use lowercase letters, numbers and hyphens. Keep IDs stable when editing existing items
because references and deep links depend on them. For new collections, add tests that name the
item when a field or reference is invalid.

- **Update volunteer openings.** Set `draft-crew.openSpots` from 0 to 3 in
  `content/volunteer.ts`. After rebuilding, the flyer changes from “Waitlist” to “3 spots open”
  and Home counts one additional open role. The count measures how many roles have openings.
- **Correct an impact figure.** Edit `stats` → `meals-shared` → `value` in `content/impact.ts`.
  After rebuilding, the hero insert and the Home and Impact tallies all show that value.
- **Change visiting hours.** Edit `openingSchedule` in `content/business.ts`. Use same-day entries
  such as `Mo-Fr 09:00–17:00; Sa 09:00–13:00` and omit any closed days.
  The configured IANA zone is used for the browser's open status and orientation dates,
  refreshed each minute. The static page shows weekly hours and the full orientation schedule.

## Public configuration and enquiries

`site.config.json` is the Jamstacks provisioner's public configuration. Its fields are
`name`, `description`, `domain`, optional `timeZone`, `jamstacks.siteId`,
`jamstacks.cdnUrl` and optional `provisioningId`.

| Environment variable | Build-time setting |
| --- | --- |
| `JAMSTACKS_SITE` | Public website ID. Blank retains the file default. |
| `NEXT_PUBLIC_JAMSTACKS_CDN_URL` | Public CDN base. Defaults to `https://cdn.jamstacks.net`. |
| `NEXT_PUBLIC_SITE_DOMAIN` | Hostname override for the public domain. |
| `SITE_TIME_ZONE` | IANA time zone override. |
| `PAGES_BASE_PATH` | Project path such as `/preview`. Blank serves at the domain root. |
| `PAGES_BASE_URL` | Actual Pages origin and path. Takes precedence for canonical URLs. |
| `JAMSTACKS_ALLOW_LOCAL_CDN` | Localhost-only test opt-in. GitHub Actions disallows it. |

Copy `.env.example` to `.env.local` for local overrides. Keep credentials out of the public
configuration and build output.

With a site ID, Contact renders one `jamstacks-support-form` host and one Jamstacks site bootstrap.
The hosted runtime owns the name, email and message fields and submission. Navigating to and from
Contact uses full document loads so the form is available on repeated visits. With a blank site ID,
visitors can email the foundation directly. Email remains visible in both states.
Giving and volunteer actions start enquiries. The site accepts no payments.

## Checks and publishing

```sh
npm run check
PAGES_BASE_PATH=/preview PAGES_BASE_URL=https://owner.github.io/preview npm run build
npm start -- --base /preview --port 3000
```

For Contact or URL changes, repeat the project-path build with a valid test `JAMSTACKS_SITE`.
Check route links and fragments, the sitemap and canonical/OG URLs, and Contact navigation in
both directions. Test a message separately against the configured backend when delivery needs
verification. If setting a host CSP, allow the inline theme bootstrap, same-origin assets,
the configured Jamstacks CDN and form API, and `frame-src https://www.google.com` for the map.

To publish through GitHub Pages, set the source to GitHub Actions. The existing
`.github/workflows/pages.yml` preserves Jamstacks' `provisioning_id` and correlated run name.
It checks pull requests and publishes main or manual runs. Set the custom domain and HTTPS in
Pages settings, or let the workflow manage them with `PAGES_ADMIN_TOKEN`. DNS is configured
separately. GitHub Actions deployments do not need a `public/CNAME` file.

`jamstacks/` contains removable gallery metadata and homepage screenshots. Customer builds,
tests and Pages need only the website checkout. After a fresh root build, use the gallery operator's
[capture instructions](jamstacks/README.md) to regenerate the screenshots and run
`node --test jamstacks/config.test.mjs`. Once the site has been reviewed, `plan/` and
`.claude/skills/` can be removed before gallery publication.
