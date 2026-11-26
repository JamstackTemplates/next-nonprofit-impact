import type { ProgramId } from './programs.ts';

interface Story {
  id: string;
  programId: ProgramId;
  /** Fictitious first name only. */
  name: string;
  quote: string;
  story: string;
  featured: boolean;
}

export const stories: readonly Story[] = [
  { id: 'marisol-pantry', programId: 'pantry-on-wheels', name: 'Marisol', quote: 'Fresh fruit on the table again, without three bus transfers.', story: 'Marisol is raising two grandchildren. She used to take three buses to get fresh groceries and now meets the pantry van every Tuesday.', featured: true },
  { id: 'dev-reading', programId: 'reading-corners', name: 'Dev', quote: 'I read the whole dragon book to Ms Ortiz.', story: 'At eight, Dev used to avoid books at school. After a term with a Reading Corners volunteer, he read aloud at assembly.', featured: false },
  { id: 'walter-warm-homes', programId: 'warm-homes', name: 'Walter', quote: 'First winter in years I didn’t wear my coat indoors.', story: 'At 81, Walter was spending more of his fixed income on heat. A Warm Homes crew sealed eleven windows, and his heating bill went down.', featured: false },
];
