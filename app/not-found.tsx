import { NotFoundArt, HalftoneBand } from '../components/print-art';
import { PageTitle, Lede } from '../components/page-head';
import { SiteLink } from '../components/site-link';

export default function NotFound() {
  return <section className="section-space print-grain relative bg-bg text-center">
    <HalftoneBand />
    <div className="wrap relative flex flex-col items-center">
      <NotFoundArt className="mb-5 w-full max-w-90" />
      <PageTitle>This page slipped through our hands</PageTitle>
      <Lede>Try one of these pages to find your way back.</Lede>
      <nav aria-label="Find your way back" className="mt-7 flex flex-wrap justify-center gap-3">
        <SiteLink className="border border-dashed border-line bg-raised px-4 py-2 font-black underline" href="/">Home</SiteLink>
        <SiteLink className="border border-dashed border-line bg-raised px-4 py-2 font-black underline" href="/programs/">Programs</SiteLink>
        <SiteLink className="border border-dashed border-line bg-raised px-4 py-2 font-black underline" href="/give/">Give</SiteLink>
      </nav>
    </div>
  </section>;
}
