import { hub } from './business.ts';

export type ProgramIcon = 'basket' | 'book' | 'house' | 'badge';

interface Program {
  /** Stable route fragment, also used by other collections. */
  id: string;
  name: string;
  summary: string;
  serves: string;
  schedule: string;
  location: string;
  icon: ProgramIcon;
  accent: 'plum' | 'sun' | 'mint' | 'coral';
}

export const programs = [
  { id: 'pantry-on-wheels', name: 'Pantry on Wheels', summary: 'A converted delivery van brings fresh groceries to six neighbourhood stops every week.', serves: 'Families and older residents without easy access to a supermarket', schedule: 'Tue, Thu and Sat, 10:00–14:00', location: "Six rotating stops in the West End, South Side and Olneyville", icon: 'basket', accent: 'sun' },
  { id: 'reading-corners', name: 'Reading Corners', summary: 'Trained volunteers read one-to-one with children in after-school library corners.', serves: 'Children aged 6–11 reading below grade level', schedule: 'Mon–Thu, 15:30–17:00 during the school year', location: 'Four branch libraries', icon: 'book', accent: 'mint' },
  { id: 'warm-homes', name: 'Warm Homes', summary: 'Volunteer crews seal drafts, insulate pipes and fit weather-stripping before winter.', serves: 'Homeowners aged 65+ on a fixed income', schedule: 'Saturdays, October–March', location: "Clients’ homes across Providence", icon: 'house', accent: 'coral' },
  { id: 'first-jobs', name: 'First Jobs', summary: 'Mentors coach teenagers through résumés, interviews and their first eight weeks at work.', serves: 'Young people aged 16–19', schedule: 'Wednesday evenings, 18:00–19:30', location: hub ? 'The Volunteer Hub' : 'Ask us about the meeting location', icon: 'badge', accent: 'plum' },
] as const satisfies readonly Program[];

export type ProgramData = typeof programs[number];
export type ProgramId = ProgramData['id'];
export const programById = Object.fromEntries(programs.map(program => [program.id, program])) as Record<ProgramId, ProgramData>;
