import { business } from '../content/business';
import { reportYear } from '../content/impact';
import { businessStructuredData, jsonLd } from '../lib/structured-data';
import { pageMetadata } from '../lib/metadata';
import { FeaturedStory, ImpactTally } from '../components/impact-print';
import { HeroActions, HomeHeading, HomeHero, HomeWordmark, Mission, ProgramZines, Value, Values, VolunteerTeaser } from '../components/home-spreads';
import { Lede } from '../components/page-head';
import { PledgeStubs } from '../components/pledge-stubs';
import { Action, Heading, Note, Spread, TextAction } from '../components/print-layout';

export const metadata = pageMetadata('/');

export default function HomePage() {
  return <>
    <HomeHero>
      <HomeWordmark />
      <HomeHeading>{business.tagline}</HomeHeading>
      <Lede>{business.introduction}</Lede>
      <HeroActions>
        <Action href="/give/">See how to give</Action>
        <Action href="/volunteer/" quiet>Find a volunteer role</Action>
      </HeroActions>
    </HomeHero>

    <Mission>
      <p className="eyebrow mb-4 text-sun">Our mission</p>
      <h2 className="section-title max-w-[23ch]">We believe a neighbourhood is only as strong as its most stretched household</h2>
      <Values><Value>Neighbours first</Value><Value>Every dollar traced</Value><Value>Doors always open</Value></Values>
    </Mission>

    <ProgramZines>
      <Heading>Four ways we show up</Heading>
    </ProgramZines>

    <ImpactTally>
      <p className="eyebrow mb-3 text-mint">{reportYear} impact tally</p>
      <Heading>A year of showing up</Heading>
      <div className="mt-4 text-sun"><TextAction href="/impact/">See the full report</TextAction></div>
    </ImpactTally>

    <FeaturedStory><Note>From the neighbourhood</Note><Heading>A neighbour’s story</Heading></FeaturedStory>

    <VolunteerTeaser>
      <div className="mt-3"><TextAction href="/volunteer/">Find a volunteer role</TextAction></div>
    </VolunteerTeaser>

    <Spread tone="surface" edge="stamp" grid>
      <Heading>What a gift can do</Heading>
      <PledgeStubs limit={3}>
        <div className="mt-8"><Action href="/give/">See how to give</Action></div>
      </PledgeStubs>
    </Spread>

    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(businessStructuredData()) }} />
  </>;
}
