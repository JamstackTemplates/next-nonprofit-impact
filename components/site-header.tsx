import { DarkModeToggle } from 'jamstacks';
import { business } from '../content/business';
import { MobileMenu } from './mobile-menu';
import { OpenHandsMark } from './print-art';
import { SiteLink } from './site-link';

export const navigation = [
  ['/programs/', 'Programs'], ['/impact/', 'Impact'], ['/volunteer/', 'Volunteer'],
  ['/give/', 'Give'], ['/contact/', 'Contact'],
] as const;

export function Wordmark() {
  return <SiteLink href="/" className="flex shrink-0 items-center gap-2.5 no-underline">
    <OpenHandsMark className="h-10 w-9 shrink-0 sm:h-11 sm:w-10" />
    <span className="wordmark max-w-[9rem] text-[.96rem] sm:text-[1.05rem]">{business.name}</span>
  </SiteLink>;
}

function MainLinks() {
  return navigation.map(([href, label]) => <SiteLink key={href} href={href} markCurrent="page"
    className={href === '/give/' ? 'button px-5' : 'flex min-h-11 items-center font-bold'}>{label}</SiteLink>);
}

export function SiteHeader() {
  return <header className="site-shell print-grain border-b border-dashed border-line bg-bg">
    <div aria-hidden="true" className="riso-bar" />
    <div className="wrap flex min-h-[4.3rem] items-center justify-between gap-3 lg:min-h-[5.3rem]">
      <Wordmark />
      <div className="flex items-center gap-3 lg:gap-6">
        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex"><MainLinks /></nav>
        <MobileMenu><MainLinks /></MobileMenu>
        <div className="theme-toggle shrink-0"><DarkModeToggle /></div>
      </div>
    </div>
  </header>;
}
