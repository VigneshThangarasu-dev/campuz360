'use client';

import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { cn } from '../lib/cn';
import {
  mobileNavIconKey,
  partitionMobileNav,
  type MobileNavIconKey,
  type MobileNavItem,
} from '../lib/mobile-nav';

interface MobileBottomNavProps {
  platformHref: string;
  nav: MobileNavItem[];
  homeCurrent: boolean;
  isActive: (href: string) => boolean;
}

const ICON_PATHS: Record<MobileNavIconKey, string[]> = {
  home: ['M3 10.5 12 3l9 7.5', 'M5 9.5V20h5.5v-5.5h3V20H19V9.5'],
  dashboard: ['M4 4h6.5v6.5H4z', 'M13.5 4H20v6.5h-6.5z', 'M4 13.5h6.5V20H4z', 'M13.5 13.5H20V20h-6.5z'],
  profile: ['M12 12a3.8 3.8 0 1 0 0-7.6 3.8 3.8 0 0 0 0 7.6Z', 'M5 20a7 7 0 0 1 14 0'],
  directory: ['M9 11a3.2 3.2 0 1 0 0-6.4A3.2 3.2 0 0 0 9 11Z', 'M3.5 19.5a5.5 5.5 0 0 1 11 0', 'M16.5 10.5a2.6 2.6 0 1 0 0-5.2', 'M17.5 14a4.5 4.5 0 0 1 3 4.5'],
  roles: ['M12 3.4 19.2 6.2v5.4c0 4.4-3 7.5-7.2 8.8-4.2-1.3-7.2-4.4-7.2-8.8V6.2L12 3.4Z'],
  orgs: ['M12 4v4', 'M6 16v-3a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v3', 'M9.5 4h5v3h-5z', 'M4 16h4v4H4z', 'M16 16h4v4h-4z'],
  audit: ['M8 4h8a2 2 0 0 1 2 2v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V6a2 2 0 0 1 2-2Z', 'M9 9h6M9 13h6M9 17h4'],
  requests: ['M4.6 12a7.4 7.4 0 0 1 12.6-5.3', 'M17.4 4.4v4.1h-4.1', 'M19.4 12a7.4 7.4 0 0 1-12.6 5.3', 'M6.6 19.6v-4.1h4.1'],
  tasks: ['M9 12.2 11 14.2 15.2 10', 'M5 5h14a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z'],
  announcements: ['M4.6 10.1v3.8h2.5L13.4 18V6L7.1 10.1H4.6Z', 'M16.4 8.6a4.2 4.2 0 0 1 0 6.8'],
  inbox: ['M12 4.2a4.8 4.8 0 0 1 4.8 4.8v2.3c0 .9.3 1.7.9 2.4l.8.9H5.5l.8-.9c.6-.7.9-1.5.9-2.4V9A4.8 4.8 0 0 1 12 4.2Z', 'M10.1 18.4a1.9 1.9 0 0 0 3.8 0'],
  preferences: ['M4 7h10M18 7h2M4 17h4M12 17h8M14 5v4M8 15v4'],
  communities: ['M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z', 'M4 12h16', 'M12 4c2.5 2.4 3.8 5.1 3.8 8s-1.3 5.6-3.8 8c-2.5-2.4-3.8-5.1-3.8-8s1.3-5.6 3.8-8Z'],
  housing: ['M5 20V6.2A1.2 1.2 0 0 1 6.2 5h11.6A1.2 1.2 0 0 1 19 6.2V20', 'M9.2 20v-5.2h5.6V20', 'M8.2 8.4h2.2M13.6 8.4h2.2M8.2 11.6h2.2M13.6 11.6h2.2'],
  maintenance: ['M14.7 6.3a4 4 0 0 0-5.4 5.4L4.5 16.5a1.4 1.4 0 0 0 2 2l4.8-4.8a4 4 0 0 0 5.4-5.4l-2.3 2.3-1.7-1.7 2-2.6Z'],
  events: ['M4 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2.2a1.8 1.8 0 0 0 0 3.6V16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2.2a1.8 1.8 0 0 0 0-3.6V8Z', 'M10 6v12'],
  calendar: ['M4 7.2a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10.4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7.2Z', 'M4 9.6h16M8 3.6v3.2M16 3.6v3.2'],
  more: ['M6 12h.01M12 12h.01M18 12h.01'],
  fallback: ['M12 19a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z'],
};

function MobileNavIcon({ name, className }: { name: MobileNavIconKey; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn('h-[22px] w-[22px] shrink-0', className)}
    >
      {ICON_PATHS[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

const itemClass = (active: boolean) =>
  cn(
    'flex min-h-[44px] min-w-[2.75rem] flex-col items-center justify-center gap-0.5 px-2 transition-colors duration-150',
    active ? 'text-primary-dark' : 'text-mut hover:text-ink',
  );

export function MobileBottomNav({ platformHref, nav, homeCurrent, isActive }: MobileBottomNavProps) {
  const { primary, overflow } = partitionMobileNav(platformHref, nav);
  const moreActive = overflow.some((item) => isActive(item.href));

  return (
    <nav
      aria-label="Mobile navigation"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden"
    >
      <div className="pointer-events-auto flex w-fit max-w-[calc(100vw-24px)] items-center justify-center gap-1 rounded-full border border-line/90 bg-card/95 px-3 py-1 shadow-lg backdrop-blur-md">
        {primary.map((item, index) => {
          const active = index === 0 ? homeCurrent : isActive(item.href);
          return (
            <a
              key={`${item.href}-${item.label}`}
              href={item.href}
              aria-current={active ? 'page' : undefined}
              className={itemClass(active)}
            >
              <MobileNavIcon name={mobileNavIconKey(item.href)} />
              <span className="text-center text-[11px] font-semibold leading-tight">
                {item.label}
              </span>
            </a>
          );
        })}
        {overflow.length > 0 ? (
          <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild>
              <button type="button" aria-label="More navigation links" className={itemClass(moreActive)}>
                <MobileNavIcon name="more" />
                <span className="text-center text-[11px] font-semibold leading-tight">More</span>
              </button>
            </DropdownMenu.Trigger>
            <DropdownMenu.Portal>
              <DropdownMenu.Content
                side="top"
                align="end"
                sideOffset={10}
                className="z-40 min-w-[11rem] rounded-2xl border border-line bg-card p-1.5 shadow-xl"
              >
                {overflow.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <DropdownMenu.Item key={`${item.href}-${item.label}`} asChild>
                      <a
                        href={item.href}
                        aria-current={active ? 'page' : undefined}
                        className={cn(
                          'flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-semibold outline-none transition-colors duration-150 focus:bg-bg',
                          active ? 'text-primary-dark' : 'text-mut hover:bg-bg hover:text-ink',
                        )}
                      >
                        <MobileNavIcon name={mobileNavIconKey(item.href)} className="h-4 w-4" />
                        <span>{item.label}</span>
                      </a>
                    </DropdownMenu.Item>
                  );
                })}
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>
        ) : null}
      </div>
    </nav>
  );
}
