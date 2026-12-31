import { describe, expect, it } from 'vitest';
import { mobileNavIconKey, partitionMobileNav } from './mobile-nav';

describe('partitionMobileNav', () => {
  it('keeps all items in primary when total with Home is 5 or fewer', () => {
    const flow = partitionMobileNav('/', [
      { href: '/flow', label: 'My requests' },
      { href: '/flow/tasks', label: 'My tasks' },
    ]);
    expect(flow.primary.map((i) => i.label)).toEqual(['Home', 'My requests', 'My tasks']);
    expect(flow.overflow).toEqual([]);

    const connect = partitionMobileNav('/', [
      { href: '/connect', label: 'Announcements' },
      { href: '/connect/notifications', label: 'Inbox' },
      { href: '/connect/settings', label: 'Preferences' },
    ]);
    expect(connect.primary).toHaveLength(4);
    expect(connect.overflow).toEqual([]);

    const sphere = partitionMobileNav('/', [{ href: '/sphere', label: 'Communities' }]);
    expect(sphere.primary).toHaveLength(2);
    expect(sphere.overflow).toEqual([]);
  });

  it('splits Nexus admin navigation into Home + 3 primary + More overflow', () => {
    const nexusAdmin = partitionMobileNav('http://localhost:3000', [
      { href: '/nexus', label: 'Dashboard' },
      { href: '/nexus/profile', label: 'Profile' },
      { href: '/nexus/directory', label: 'Directory' },
      { href: '/nexus/admin/roles', label: 'Roles' },
      { href: '/nexus/admin/orgs', label: 'Orgs' },
      { href: '/nexus/admin/audit', label: 'Audit' },
    ]);
    expect(nexusAdmin.primary.map((i) => i.label)).toEqual([
      'Home',
      'Dashboard',
      'Profile',
      'Directory',
    ]);
    expect(nexusAdmin.overflow.map((i) => i.label)).toEqual(['Roles', 'Orgs', 'Audit']);
  });

  it('does not show More for Nexus standard users without admin/audit links', () => {
    const nexusUser = partitionMobileNav('/', [
      { href: '/nexus', label: 'Dashboard' },
      { href: '/nexus/profile', label: 'Profile' },
      { href: '/nexus/directory', label: 'Directory' },
    ]);
    expect(nexusUser.primary).toHaveLength(4);
    expect(nexusUser.overflow).toEqual([]);
  });
});

describe('mobileNavIconKey', () => {
  it('maps every module route and full platform URLs to recognizable icons', () => {
    expect(mobileNavIconKey('http://localhost:3000/')).toBe('home');
    expect(mobileNavIconKey('/nexus')).toBe('dashboard');
    expect(mobileNavIconKey('/nexus/profile')).toBe('profile');
    expect(mobileNavIconKey('/nexus/directory')).toBe('directory');
    expect(mobileNavIconKey('/nexus/admin/roles')).toBe('roles');
    expect(mobileNavIconKey('/nexus/admin/orgs')).toBe('orgs');
    expect(mobileNavIconKey('/nexus/admin/audit')).toBe('audit');
    expect(mobileNavIconKey('/flow')).toBe('requests');
    expect(mobileNavIconKey('/flow/tasks')).toBe('tasks');
    expect(mobileNavIconKey('/connect')).toBe('announcements');
    expect(mobileNavIconKey('/connect/notifications')).toBe('inbox');
    expect(mobileNavIconKey('/connect/settings')).toBe('preferences');
    expect(mobileNavIconKey('/sphere')).toBe('communities');
    expect(mobileNavIconKey('/residence')).toBe('housing');
    expect(mobileNavIconKey('/residence/maintenance')).toBe('maintenance');
    expect(mobileNavIconKey('/pulse')).toBe('events');
    expect(mobileNavIconKey('/pulse/calendar')).toBe('calendar');
    expect(mobileNavIconKey('/unknown')).toBe('fallback');
  });
});
