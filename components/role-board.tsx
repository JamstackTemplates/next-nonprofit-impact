'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { programs, programById, type ProgramId } from '../content/programs';
import { commitments, roles, type Commitment } from '../content/volunteer';
import { InkIcon, HalftoneBand } from './print-art';

const programFilters = [['all', 'All'], ...programs.map(({ id, name }) => [id, name] as const)] as const;
const commitmentFilters = [['all', 'Any'], ...Object.entries(commitments) as [Commitment, string][]] as const;

function FilterGroup<T extends string>({ label, options, selection, onChange }: {
  label: ReactNode; options: ReadonlyArray<readonly [T, string]>; selection: T; onChange: (value: T) => void;
}) {
  return <fieldset className="min-w-0">
    <legend className="mb-2 font-black">{label}</legend>
    <div className="flex flex-wrap gap-2">{options.map(([value, text]) =>
      <button type="button" key={value} className="filter-chip" aria-pressed={selection === value} onClick={() => onChange(value)}>{text}</button>)}</div>
  </fieldset>;
}

function RoleFlyer({ role }: { role: typeof roles[number] }) {
  const program = programById[role.programId];
  return <li id={role.id} className="role-flyer print-grain border border-line p-5 pt-8 pb-8 even:md:rotate-1">
    <p className="program-tab text-sm" data-spot={program.accent}>{program.name}</p>
    <h3 className="mt-3 text-[1.55rem] tracking-tight">{role.title}</h3>
    <p className="mt-2">{role.summary}</p>
    <dl className="mt-4 grid gap-2 border-t border-line pt-3 text-sm">
      <div className="flex gap-2"><dt className="sr-only">When</dt><dd className="flex items-center gap-2"><InkIcon name="clock" className="size-4 shrink-0" />{role.when} · {commitments[role.commitment]}</dd></div>
      <div className="flex flex-wrap gap-x-2"><dt className="font-black">Minimum age</dt><dd>{role.minimumAge}</dd></div>
      <div><dt className="font-black">Skills</dt><dd><ul className="list-disc pl-4">{role.skills.map(skill => <li key={skill}>{skill}</li>)}</ul></dd></div>
    </dl>
    <p className="stamp mt-5" data-waitlist={role.openSpots === 0}>{role.openSpots === 0 ? 'Waitlist' : `${role.openSpots} ${role.openSpots === 1 ? 'spot' : 'spots'} open`}</p>
  </li>;
}

export function RoleBoard({ children, programLabel, commitmentLabel }: {
  children: ReactNode; programLabel: ReactNode; commitmentLabel: ReactNode;
}) {
  const [ready, setReady] = useState(false);
  const [program, setProgram] = useState<ProgramId | 'all'>('all');
  const [commitment, setCommitment] = useState<Commitment | 'all'>('all');
  useEffect(() => setReady(true), []);
  const visible = roles.filter(role => (program === 'all' || role.programId === program) &&
    (commitment === 'all' || role.commitment === commitment));
  return <section className="section-space print-grain paper-grid relative bg-surface">
    <HalftoneBand />
    <div className="wrap relative">
      {children}
      {ready ? <div className="mt-7 grid gap-4 border-y border-line py-4">
        <FilterGroup label={programLabel} options={programFilters} selection={program} onChange={setProgram} />
        <FilterGroup label={commitmentLabel} options={commitmentFilters} selection={commitment} onChange={setCommitment} />
        <p role="status" aria-live="polite" aria-atomic="true" className="font-bold text-muted">{visible.length} {visible.length === 1 ? 'role' : 'roles'} shown</p>
      </div> : null}
      {visible.length ? <ul className="mt-7 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {visible.map(role => <RoleFlyer role={role} key={role.id} />)}
      </ul> : <p className="mt-6">No roles match these filters.</p>}
    </div>
  </section>;
}
