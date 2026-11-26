import type { ProgramId } from './programs.ts';

export const commitments = { 'one-off': 'One-off', weekly: 'Weekly', seasonal: 'Seasonal' } as const;
export type Commitment = keyof typeof commitments;

interface Role {
  id: string;
  title: string;
  programId: ProgramId;
  commitment: Commitment;
  when: string;
  minimumAge: number;
  skills: string[];
  /** Zero puts the role on the waitlist. */
  openSpots: number;
  summary: string;
}

export const roles: readonly Role[] = [
  { id: 'van-crew', title: 'Van crew', programId: 'pantry-on-wheels', commitment: 'weekly', when: 'One 4-hour shift, Tue/Thu/Sat', minimumAge: 18, skills: ['Comfortable lifting 20 lb', 'Friendly at the door'], openSpots: 6, summary: 'Ride with the pantry van, set out produce and welcome neighbours at each stop.' },
  { id: 'pantry-packer', title: 'Hub packer', programId: 'pantry-on-wheels', commitment: 'one-off', when: 'Any weekday morning, 2 hours', minimumAge: 14, skills: ['Sorting groceries', 'Working alongside a small team'], openSpots: 12, summary: 'Sort produce and pack grocery bags at the hub before the van heads out.' },
  { id: 'reading-buddy', title: 'Reading buddy', programId: 'reading-corners', commitment: 'weekly', when: 'One afternoon a week, school year', minimumAge: 18, skills: ['Patience with young readers', 'Ready to complete training'], openSpots: 9, summary: 'Read one-to-one with a child at a neighbourhood library.' },
  { id: 'book-drive-lead', title: 'Book drive lead', programId: 'reading-corners', commitment: 'seasonal', when: 'August–September', minimumAge: 16, skills: ['Organising a pickup', 'Sorting books by age'], openSpots: 2, summary: 'Collect gently used children’s books for the start of the school year.' },
  { id: 'draft-crew', title: 'Draft-proofing crew', programId: 'warm-homes', commitment: 'seasonal', when: 'Saturdays, October–March', minimumAge: 18, skills: ['Basic hand tools (we train you)'], openSpots: 0, summary: 'Help a small crew seal windows and doors in older neighbours’ homes.' },
  { id: 'job-mentor', title: 'First Jobs mentor', programId: 'first-jobs', commitment: 'weekly', when: 'Wednesday evenings, 8 weeks', minimumAge: 21, skills: ['Experience interviewing for work', 'Time for weekly check-ins'], openSpots: 4, summary: 'Coach a teenager through interviews and check in through their first eight weeks on the job.' },
];

interface Orientation {
  id: string;
  /** Calendar date and same-day start/end in the hub's local time. */
  date: string;
  start: string;
  end: string;
}

const orientationSchedule: Orientation[] = [
  { id: 'dec-05', date: '2026-12-05', start: '10:00', end: '11:30' },
  { id: 'dec-09', date: '2026-12-09', start: '18:00', end: '19:30' },
  { id: 'dec-12', date: '2026-12-12', start: '10:00', end: '11:30' },
  { id: 'jan-09', date: '2027-01-09', start: '10:00', end: '11:30' },
];

export const orientations: readonly Orientation[] = orientationSchedule.toSorted((a, b) =>
  a.date.localeCompare(b.date) || a.start.localeCompare(b.start));

export const openRoleCount = roles.filter(role => role.openSpots > 0).length;
