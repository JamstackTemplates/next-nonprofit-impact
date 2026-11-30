import assert from 'node:assert/strict';
import { test } from 'node:test';
import config from '../site.config.json' with { type: 'json' };
import { business, headline, hub, introduction, serviceArea } from '../content/business.ts';
import { faq, levels, ways } from '../content/giving.ts';
import { allocation, milestones, reportYear, stats } from '../content/impact.ts';
import { programs } from '../content/programs.ts';
import { stories } from '../content/stories.ts';
import { commitments, openRoleCount, orientations, roles } from '../content/volunteer.ts';
import { validateHours } from '../lib/hours.ts';
import { businessStructuredData, jsonLd } from '../lib/structured-data.ts';

const programIds = new Set<string>(programs.map(program => program.id));
const clock = /^([01]\d|2[0-3]):[0-5]\d$/;

function validateIds(collection: string, items: readonly { id: string }[]) {
  assert.ok(items.length, `${collection}: at least one item required`);
  const seen = new Set<string>();
  for (const { id } of items) {
    assert.match(id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, `${collection}.${id}: use a lowercase URL-safe id`);
    assert.ok(!seen.has(id), `${collection}.${id}: duplicate id`);
    seen.add(id);
  }
}

function requiredText(item: string, fields: Record<string, string>) {
  for (const [key, value] of Object.entries(fields)) assert.ok(value.trim(), `${item}.${key}: required`);
}

function programReference(item: string, programId: string) {
  assert.ok(programIds.has(programId), `${item}.programId: unknown program "${programId}"`);
}

test('business contact details and hub hours are editable and valid', () => {
  requiredText('site', { name: config.name, description: config.description, headline, introduction });
  requiredText('business.enquiries', business.enquiries);
  assert.match(business.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'business.email: valid public email required');
  if (business.phone) assert.match(business.phoneNumber, /^\+?\d{5,}$/);
  if (business.hours.length) validateHours(business.hours);
  if (hub) {
    requiredText('hub', { street: hub.street, city: hub.city, country: hub.country });
    assert.match(hub.country, /^[A-Z]{2}$/);
    assert.ok(hub.mapAddress.includes(hub.street));
  }
});

test('each program has a URL-safe ID, visit details, illustration and two figures', () => {
  validateIds('programs', programs);
  for (const { id, name, summary, serves, schedule, location, icon, accent } of programs) {
    requiredText(`programs.${id}`, { name, summary, serves, schedule, location });
    assert.ok(['basket', 'book', 'house', 'badge'].includes(icon), `programs.${id}.icon: unknown illustration`);
    assert.ok(['plum', 'sun', 'mint', 'coral'].includes(accent), `programs.${id}.accent: unknown ink`);
    const figures = stats.filter(stat => stat.programId === id);
    assert.equal(figures.length, 2, `programs.${id}: expected two impact stats`);
    assert.equal(figures.filter(stat => stat.headline).length, 1, `programs.${id}: expected one headline stat`);
  }
});

test('report stats and milestones belong to the report period and allocation totals a dollar', () => {
  validateIds('stats', stats);
  validateIds('allocation', allocation);
  validateIds('milestones', milestones);
  assert.match(reportYear, /^\d{4}$/, 'reportYear: expected a four-digit year');
  for (const { id, label, value, unit, programId, period, headline } of stats) {
    requiredText(`stats.${id}`, unit === undefined ? { label } : { label, unit });
    assert.ok(Number.isSafeInteger(value) && value >= 0, `stats.${id}.value: expected a non-negative integer`);
    if (programId !== null) programReference(`stats.${id}`, programId);
    assert.equal(period, reportYear, `stats.${id}.period: expected ${reportYear}`);
    assert.equal(typeof headline, 'boolean', `stats.${id}.headline: expected a boolean`);
  }
  assert.ok(stats.find(stat => stat.id === 'meals-shared')?.headline, 'stats.meals-shared: homepage needs the headline figure');
  assert.equal(stats.filter(stat => stat.headline).length, 5, 'stats: expected five headline figures');
  for (const { id, label, cents } of allocation) {
    requiredText(`allocation.${id}`, { label });
    assert.ok(Number.isSafeInteger(cents) && cents >= 0 && cents <= 100, `allocation.${id}.cents: use whole cents between 0 and 100`);
  }
  assert.equal(allocation.reduce((sum, item) => sum + item.cents, 0), 100,
    `allocation: cents must total 100 (check ${allocation.map(item => item.id).join(', ')})`);
  for (const { id, month, title, detail } of milestones) {
    requiredText(`milestones.${id}`, { title, detail });
    assert.match(month, new RegExp(`^${reportYear}-(0[1-9]|1[0-2])$`), `milestones.${id}.month: expected a month in ${reportYear}`);
  }
});

test('stories have valid program references and one featured story', () => {
  validateIds('stories', stories);
  for (const { id, name, quote, story, programId, featured } of stories) {
    requiredText(`stories.${id}`, { name, quote, story });
    assert.match(name, /^\p{L}+(?:['’-]\p{L}+)*$/u, `stories.${id}.name: use a first name only`);
    programReference(`stories.${id}`, programId);
    assert.equal(typeof featured, 'boolean', `stories.${id}.featured: expected a boolean`);
  }
  const featured = stories.filter(story => story.featured);
  assert.equal(featured.length, 1, `stories: feature exactly one story (currently ${featured.map(story => story.id).join(', ') || 'none'})`);
});

test('volunteer role requirements and orientation windows are valid', () => {
  validateIds('roles', roles);
  validateIds('orientations', orientations);
  for (const { id, title, programId, commitment, when, minimumAge, skills, openSpots, summary } of roles) {
    requiredText(`roles.${id}`, { title, when, summary });
    programReference(`roles.${id}`, programId);
    assert.ok(Object.hasOwn(commitments, commitment), `roles.${id}.commitment: unknown commitment`);
    assert.ok(Number.isSafeInteger(minimumAge) && minimumAge >= 14 && minimumAge <= 21, `roles.${id}.minimumAge: use an integer from 14 to 21`);
    assert.ok(Number.isSafeInteger(openSpots) && openSpots >= 0, `roles.${id}.openSpots: use a non-negative integer`);
    assert.ok(skills.length && skills.every(skill => skill.trim()), `roles.${id}.skills: enter at least one skill and remove blank entries`);
  }
  assert.equal(openRoleCount, roles.length - roles.filter(role => role.openSpots === 0).length);
  for (const { id, date, start, end } of orientations) {
    const parsed = new Date(`${date}T12:00:00Z`);
    assert.ok(/^\d{4}-\d{2}-\d{2}$/.test(date) && Number.isFinite(parsed.valueOf()) && parsed.toISOString().slice(0, 10) === date,
      `orientations.${id}.date: enter a real calendar date in YYYY-MM-DD`);
    assert.ok(clock.test(start) && clock.test(end) && start < end, `orientations.${id}: enter same-day HH:MM start before end`);
  }
});

test('giving levels, ways and FAQs have valid amounts, copy and actions', () => {
  validateIds('levels', levels);
  validateIds('ways', ways);
  validateIds('faq', faq);
  for (const { id, amount, provides, programId } of levels) {
    requiredText(`levels.${id}`, { provides });
    programReference(`levels.${id}`, programId);
    assert.ok(Number.isSafeInteger(amount) && amount >= 1 && amount <= 10_000, `levels.${id}.amount: use whole US dollars from 1 to 10000`);
  }
  for (const { id, title, how, action } of ways) {
    requiredText(`ways.${id}`, { title, how });
    assert.ok(['contact', 'mail', 'dropoff'].includes(action), `ways.${id}.action: unknown action`);
  }
  for (const { id, question, answer } of faq) requiredText(`faq.${id}`, { question, answer });
});

test('NGO schema uses the shared address and hours, and JSON-LD escapes closing script tags', () => {
  const ngo = businessStructuredData();
  assert.equal(ngo['@type'], 'NGO');
  assert.equal(ngo.email, business.email);
  assert.equal(ngo.telephone, business.phoneNumber || undefined);
  assert.equal(ngo.address?.streetAddress, hub?.street);
  assert.equal(ngo.address?.postalCode, hub?.postcode || undefined);
  assert.equal(ngo.address?.addressCountry, hub?.country);
  assert.equal(ngo.areaServed, serviceArea || undefined);
  const openDays = business.hours.filter(day => day.opens && day.closes);
  assert.deepEqual(
    ngo.location?.openingHoursSpecification?.map(day => [day.dayOfWeek, day.opens, day.closes]),
    openDays.length ? openDays.map(day => [`https://schema.org/${day.day}`, day.opens, day.closes]) : undefined,
  );
  if (!hub && !openDays.length) assert.ok(!Object.hasOwn(ngo, 'location'));
  const value = { name: '</script><script>alert(1)</script>', text: '< & >' };
  const encoded = jsonLd(value);
  assert.ok(!encoded.includes('<'), 'JSON-LD must escape <');
  assert.deepEqual(JSON.parse(encoded), value);
});
