import { pageMetadata } from '../../lib/metadata';
import { GivingFaq, WaysToGive } from '../../components/giving-guide';
import { DollarAllocation } from '../../components/impact-print';
import { Issue, Lede, PageHead, PageTitle } from '../../components/page-head';
import { PledgeStubs } from '../../components/pledge-stubs';
import { OpenHandsMark } from '../../components/print-art';
import { Action, ClosingBand, Heading, Paragraph, Spread } from '../../components/print-layout';

export const metadata = pageMetadata('/give/', 'Give', 'See what a gift supports and how to enquire about pledges, workplace matching, goods drop-off or drive sponsorship.');

export default function GivePage() {
  return <>
    <PageHead art={<OpenHandsMark className="mx-auto h-46 w-39 rotate-9" />}>
      <Issue>Give</Issue>
      <PageTitle>Small gifts go far</PageTitle>
      <Lede>Put groceries on a table, give a young reader a book to keep, or help a neighbour get through winter.</Lede>
    </PageHead>

    <Spread tone="surface" edge="stamp" grid>
      <Heading>What a gift can do</Heading>
      <PledgeStubs interactive action="Make a pledge enquiry" selectedAction="Make a {amount} pledge enquiry" />
    </Spread>

    <WaysToGive>
      <Heading>Ways to give</Heading>
      <Paragraph>You can ask about a pledge, mail a cheque, bring goods to the hub or get your workplace involved.</Paragraph>
    </WaysToGive>

    <DollarAllocation><Heading>Where each dollar goes</Heading></DollarAllocation>

    <GivingFaq><Heading>Giving questions</Heading></GivingFaq>

    <ClosingBand>
      <div><Heading>Talk to us about giving</Heading><Paragraph>Tell us what you have in mind. We’ll reply with giving details.</Paragraph></div>
      <Action href="/contact/" paper>Make a pledge enquiry</Action>
    </ClosingBand>
  </>;
}
