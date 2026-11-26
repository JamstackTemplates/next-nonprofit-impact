'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, type ReactNode } from 'react';

export function MobileMenu({ children }: { children: ReactNode }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);
  const pathname = usePathname();
  useEffect(() => { if (menu.current) menu.current.open = false; }, [pathname]);
  return <details ref={menu} className="site-menu lg:hidden" onKeyDown={event => {
    if (event.key !== 'Escape' || !menu.current?.open) return;
    menu.current.open = false;
    trigger.current?.focus();
  }}>
    <summary ref={trigger} className="menu-trigger flex items-center gap-2 border border-line px-2.5 font-black">
      Menu
      <svg className="size-4 text-accent-ink" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M3 5h14M3 10h14M3 15h14" />
      </svg>
    </summary>
    <nav aria-label="Main" className="absolute inset-x-0 top-full z-10 grid gap-1 border-b border-line bg-raised px-[6vw] py-4 shadow-lg">
      {children}
    </nav>
  </details>;
}
