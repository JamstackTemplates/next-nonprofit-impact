import type { ProgramId } from './programs.ts';

interface GivingLevel {
  id: string;
  /** Whole US dollars. */
  amount: number;
  provides: string;
  programId: ProgramId;
}

interface GivingWay {
  id: string;
  title: string;
  how: string;
  action: 'contact' | 'mail' | 'dropoff';
}

export const levels: readonly GivingLevel[] = [
  { id: 'groceries-25', amount: 25, provides: 'a week of groceries for a family of four', programId: 'pantry-on-wheels' },
  { id: 'books-60', amount: 60, provides: 'a term of reading sessions and a book to keep', programId: 'reading-corners' },
  { id: 'warm-150', amount: 150, provides: 'draft-proofing materials for one home', programId: 'warm-homes' },
  { id: 'mentor-300', amount: 300, provides: 'a teenager’s full eight weeks of First Jobs coaching', programId: 'first-jobs' },
];

export const ways: readonly GivingWay[] = [
  { id: 'pledge', title: 'Pledge enquiry', how: 'Tell us what you’re considering and which program you’d like to support.', action: 'contact' },
  { id: 'cheque', title: 'Cheque by mail', how: 'Make your cheque payable to', action: 'mail' },
  { id: 'matching', title: 'Workplace matching', how: 'Ask your employer about matching gifts, then get in touch for the details they need.', action: 'contact' },
  { id: 'goods', title: 'Goods drop-off', how: 'Ask what the programs need before bringing goods to the Volunteer Hub during opening hours.', action: 'dropoff' },
  { id: 'sponsor-drive', title: 'Sponsor a drive', how: 'Tell us about your group, the drive you have in mind and the dates that work for you.', action: 'contact' },
];

export const faq = [
  { id: 'cards', question: 'Do you take card payments on this site?', answer: 'No. Send a pledge enquiry and we reply with giving details.' },
  { id: 'receipt', question: 'Will I get a receipt?', answer: 'Yes, once your gift has been received.' },
  { id: 'choose-program', question: 'Can I choose a program?', answer: 'Yes. Name the program you’d like to support in your giving enquiry.' },
  { id: 'give-goods', question: 'Can I give goods instead?', answer: 'Yes. Ask the hub what it needs before dropping by with groceries, books or supplies.' },
];
