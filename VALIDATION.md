# Local verification

The Open Hands Foundation production export builds with `npm run check` on Node 26.
The command passes 32 content, configuration, embed, opening-hours and orientation tests,
generates route types and exports all six content routes plus the themed 404.

- Chromium review covered every page at 1440px and 390px in light and dark, with a refinement
  pass for the hero insert, mobile cover art and report ledger. Checks at 360px found no page-wide
  overflow. Print mode retained the typography and paper palette from an explicit dark theme.
- Keyboard and interaction checks covered the skip link, mobile menu and Escape, filters and live
  count, pledge selection, FAQ, tally animation, theme persistence, orientation visibility and
  hub status. A JavaScript-disabled export showed all volunteer roles, the full orientation
  schedule, weekly hours, final tally numbers and giving stubs.
- Project-path exports under `/preview/` were checked with and without a public test site ID.
  The checks covered links and fragments, canonical URLs, the OG image URL, the sitemap, a
  Contact-only host and bootstrap when configured, and repeated document navigation in both
  directions. A deliberately failed test bootstrap exercised the visible email fallback.
- Both documented owner edits were tested in an isolated copy without the gallery or planning
  folders. Setting `draft-crew.openSpots` to 3 changed the flyer to “3 spots open” and Home to
  six open roles. Setting `meals-shared.value` to 185650 updated the hero and both tallies.
- The 1200×630 OG image is available in the static export. The light and dark gallery JPEGs
  were captured from a fresh root build and pass `node --test jamstacks/config.test.mjs`.

Deployment and live enquiry delivery are separate from these local checks.
