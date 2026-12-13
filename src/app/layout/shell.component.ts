import { Component } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter, map, startWith } from 'rxjs';

interface NavItem {
  label: string;
  icon: string;
  /** Omitted for sections that are not built yet. */
  path?: string;
}

const NAV: Record<'admin' | 'faculty', NavItem[]> = {
  admin: [
    { label: 'Dashboard', icon: 'dashboard', path: '/admin-page' },
    { label: 'Programs', icon: 'event', path: '/program' },
    { label: 'Partnerships', icon: 'handshake', path: '/partnership' },
    { label: 'Accounts', icon: 'group', path: '/manage-account' },
    { label: 'Reports', icon: 'assessment' },
  ],
  faculty: [
    { label: 'Programs', icon: 'event', path: '/faculty' },
    { label: 'Partners', icon: 'handshake' },
    { label: 'Reports', icon: 'assessment' },
    { label: 'Manage Content', icon: 'edit_note' },
  ],
};

@Component({
  selector: 'app-shell',
  templateUrl: './shell.component.html',
})
export class ShellComponent {
  readonly role: 'admin' | 'faculty';
  readonly nav: NavItem[];
  readonly title$;
  menuOpen = false;

  constructor(route: ActivatedRoute, router: Router) {
    this.role = route.snapshot.data['role'] ?? 'admin';
    this.nav = NAV[this.role];
    this.title$ = router.events.pipe(
      filter(event => event instanceof NavigationEnd),
      startWith(null),
      map(() => (route.snapshot.firstChild?.data['title'] as string) ?? ''),
    );
  }
}
