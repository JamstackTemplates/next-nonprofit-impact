import type { ProgramId } from './programs.ts';

export const reportYear = '2025';
interface ImpactStat {
  id: string;
  label: string;
  value: number;
  unit?: string;
  /** Null for a foundation-wide figure. */
  programId: ProgramId | null;
  period: typeof reportYear;
  headline: boolean;
}

export const stats: readonly ImpactStat[] = [
  { id: 'meals-shared', label: 'meals shared', value: 182400, programId: 'pantry-on-wheels', period: reportYear, headline: true },
  { id: 'pantry-stops', label: 'weekly pantry stops', value: 6, programId: 'pantry-on-wheels', period: reportYear, headline: false },
  { id: 'young-readers', label: 'young readers supported', value: 640, programId: 'reading-corners', period: reportYear, headline: true },
  { id: 'reading-sessions', label: 'one-to-one reading sessions', value: 9150, programId: 'reading-corners', period: reportYear, headline: false },
  { id: 'homes-warmed', label: 'homes made warmer', value: 118, programId: 'warm-homes', period: reportYear, headline: true },
  { id: 'drafts-sealed', label: 'windows and doors sealed', value: 1420, programId: 'warm-homes', period: reportYear, headline: false },
  { id: 'first-jobs-started', label: 'teenagers started a first job', value: 97, programId: 'first-jobs', period: reportYear, headline: true },
  { id: 'mentor-pairs', label: 'mentor pairs matched', value: 132, programId: 'first-jobs', period: reportYear, headline: false },
  { id: 'volunteer-hours', label: 'volunteer hours given', value: 21350, unit: 'hours', programId: null, period: reportYear, headline: true },
];

export const allocation = [
  { id: 'programs', label: 'Programs', cents: 82 },
  { id: 'operations', label: 'Running the hub', cents: 11 },
  { id: 'fundraising', label: 'Fundraising', cents: 7 },
];

export const milestones = [
  { id: 'second-van', month: '2025-02', title: 'Second pantry van on the road', detail: 'A second crew takes groceries to more neighbourhood stops.' },
  { id: 'library-four', month: '2025-04', title: 'Reading Corners opens in a fourth library', detail: 'One more branch makes room for after-school reading.' },
  { id: 'mentor-100', month: '2025-06', title: '100th First Jobs mentor pair matched', detail: 'Teenagers get a steady point of contact as they start work.' },
  { id: 'school-year', month: '2025-09', title: '640 readers enrolled for the new school year', detail: 'Volunteers return to the libraries for another year of reading.' },
  { id: 'warm-homes-season', month: '2025-11', title: 'Warm Homes crews start the winter season', detail: 'Saturday crews get to work before the cold settles in.' },
];

export const formatCount = new Intl.NumberFormat('en-US').format;
