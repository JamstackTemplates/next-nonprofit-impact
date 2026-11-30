import { business, hub } from '../../content/business';
import { pageMetadata } from '../../lib/metadata';
import { Issue, Lede, PageHead, PageTitle } from '../../components/page-head';
import { TallyMarks } from '../../components/print-art';
import { Heading, Paragraph, Spread, TextAction } from '../../components/print-layout';
import { RoleBoard } from '../../components/role-board';
import { HubBand, OrientationSpread, Step, Steps } from '../../components/volunteer-spreads';

export const metadata = pageMetadata('/volunteer/', 'Volunteer', 'Find a volunteer role, check upcoming orientation dates and get in touch with the team.');

export default function VolunteerPage() {
  return <>
    <PageHead art={<TallyMarks className="mx-auto w-[60%] max-w-39 -rotate-8 text-accent-ink drop-shadow-[4px_4px_0_var(--sun)]" />}>
      <Issue>Volunteer</Issue>
      <PageTitle>Lend a hand</PageTitle>
      <Lede>Pack groceries for two hours, read with a child each week, or join a crew for the winter. Find a role that fits your time.</Lede>
    </PageHead>

    <Spread>
      <Heading>How it works</Heading>
      <Steps>
        <Step number={1} icon="hand" title="Pick a role">Look through the flyers for the time, age and skills each team needs.</Step>
        <Step number={2} icon="calendar" title="Come to an orientation">Meet the team and talk through what you’d like to do.</Step>
        <Step number={3} icon="heart" title="Plan your first shift">We’ll arrange a first shift with your team after orientation.</Step>
      </Steps>
    </Spread>

    <RoleBoard programLabel="Program" commitmentLabel="Commitment">
      <Heading>Volunteer noticeboard</Heading>
    </RoleBoard>

    <OrientationSpread>
      <Heading>Orientation dates</Heading>
      <Paragraph>Ask the volunteer team about attending an orientation.</Paragraph>
    </OrientationSpread>

    <HubBand>
      <Heading>{hub ? 'Visit the Volunteer Hub' : 'Talk to the volunteer team'}</Heading>
      <Paragraph>{hub && business.hours.length
        ? 'Come by during opening hours for drop-in orientation or donation drop-off.'
        : 'Get in touch to arrange an orientation or donation drop-off.'}</Paragraph>
      <div className="mt-5 text-sun"><TextAction href="/contact/">Ask about a role</TextAction></div>
    </HubBand>
  </>;
}
