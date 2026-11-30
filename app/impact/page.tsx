import { serviceArea } from '../../content/business';
import { site } from '../../lib/site';
import { reportYear } from '../../content/impact';
import { pageMetadata } from '../../lib/metadata';
import { DollarAllocation, ImpactTally } from '../../components/impact-print';
import { MilestoneStrip, ProgramLedger, ReportFootnote, ReportSun, StorySpread } from '../../components/impact-report';
import { Issue, Lede, PageHead, PageTitle } from '../../components/page-head';
import { Heading } from '../../components/print-layout';

export const metadata = pageMetadata('/impact/', `${reportYear} Impact Report`, 'See what neighbours made possible through the pantry, reading, home repairs and first-job mentoring, and where each dollar went.');

export default function ImpactPage() {
  return <>
    <PageHead art={<ReportSun />}>
      <Issue>{site.name} · Annual report</Issue>
      <PageTitle>{reportYear} Impact Report</PageTitle>
      <Lede>A year of groceries on tables, books opened, drafts sealed and first shifts worked{serviceArea ? ` across ${serviceArea}` : ''}.</Lede>
    </PageHead>

    <ImpactTally><Heading>The headline tally</Heading></ImpactTally>

    <ProgramLedger><Heading>Impact by program</Heading></ProgramLedger>

    <DollarAllocation><Heading>Where each dollar goes</Heading></DollarAllocation>

    <StorySpread><Heading>In our neighbours’ words</Heading></StorySpread>

    <MilestoneStrip><Heading>The year in milestones</Heading></MilestoneStrip>

    <ReportFootnote>Figures are counted by program staff each month. The numbers here are sample data for a fictitious organisation.</ReportFootnote>
  </>;
}
