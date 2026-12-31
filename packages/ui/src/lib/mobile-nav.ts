export interface MobileNavItem {
  href: string;
  label: string;
}

export type MobileNavIconKey =
  | 'home'
  | 'dashboard'
  | 'profile'
  | 'directory'
  | 'roles'
  | 'orgs'
  | 'audit'
  | 'requests'
  | 'tasks'
  | 'announcements'
  | 'inbox'
  | 'preferences'
  | 'communities'
  | 'housing'
  | 'maintenance'
  | 'events'
  | 'calendar'
  | 'more'
  | 'fallback';

const MAX_DOCK_ITEMS = 5;

/** Split Home + module nav links into at most 5 visible dock slots (4 primary + More when > 5). */
export function partitionMobileNav(
  platformHref: string,
  nav: MobileNavItem[],
): { primary: MobileNavItem[]; overflow: MobileNavItem[] } {
  const all: MobileNavItem[] = [{ href: platformHref, label: 'Home' }, ...nav];
  if (all.length <= MAX_DOCK_ITEMS) {
    return { primary: all, overflow: [] };
  }
  return {
    primary: all.slice(0, MAX_DOCK_ITEMS - 1),
    overflow: all.slice(MAX_DOCK_ITEMS - 1),
  };
}

const ROUTE_ICONS: Record<string, MobileNavIconKey> = {
  '/': 'home',
  '/nexus': 'dashboard',
  '/nexus/profile': 'profile',
  '/nexus/directory': 'directory',
  '/nexus/admin/roles': 'roles',
  '/nexus/admin/orgs': 'orgs',
  '/nexus/admin/audit': 'audit',
  '/flow': 'requests',
  '/flow/tasks': 'tasks',
  '/connect': 'announcements',
  '/connect/notifications': 'inbox',
  '/connect/settings': 'preferences',
  '/sphere': 'communities',
  '/residence': 'housing',
  '/residence/maintenance': 'maintenance',
  '/pulse': 'events',
  '/pulse/calendar': 'calendar',
};

/** Resolve an outline icon key for a given navigation destination href. */
export function mobileNavIconKey(href: string): MobileNavIconKey {
  let pathname = href;
  try {
    pathname = new URL(href, 'http://campuz.local').pathname;
  } catch {
    pathname = href;
  }
  const normalized = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  return ROUTE_ICONS[normalized] ?? 'fallback';
}
