import { reportYear } from '../../content/impact';
import { programs } from '../../content/programs';
import { pageMetadata } from '../../lib/metadata';
import { Issue, Lede, PageHead, PageTitle } from '../../components/page-head';
import { NeighbourhoodHeroArt } from '../../components/print-art';
import { Action, ClosingBand, Heading, Paragraph } from '../../components/print-layout';
import { ProgramChapter, ProgramDetail } from '../../components/program-chapter';

export const metadata = pageMetadata('/programs/', 'Programs', 'Find out who the four Open Hands programs serve, when they run and where to find them across Providence.');

export default function ProgramsPage() {
  return <>
    <PageHead art={<div className="crop-plate hidden md:block"><NeighbourhoodHeroArt className="hero-artwork" alt="" /></div>}>
      <Issue>Programs · {reportYear}</Issue>
      <PageTitle>Help close to home</PageTitle>
      <Lede>Fresh groceries, one-to-one reading, winter repairs and first-job coaching. Find out who each program serves and where it meets.</Lede>
    </PageHead>

    {programs.map((program, index) => <ProgramChapter key={program.id} program={program} chapter={index + 1}>
      <ProgramDetail value={program.serves}>Who</ProgramDetail>
      <ProgramDetail value={program.schedule}>When</ProgramDetail>
      <ProgramDetail value={program.location}>Where</ProgramDetail>
    </ProgramChapter>)}

    <ClosingBand tone="mint">
      <div><Heading>Refer a neighbour</Heading><Paragraph>Tell us which program could help and how to reach you. We’ll talk through the next step with you.</Paragraph></div>
      <Action href="/contact/">Ask about a referral</Action>
    </ClosingBand>
  </>;
}
