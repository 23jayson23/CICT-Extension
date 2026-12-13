import { Component } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DataService, partnerStatus } from '../core/data.service';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
})
export class AdminComponent {
  readonly months = [
    ['Jan', 30], ['Feb', 50], ['Mar', 80], ['Apr', 100], ['May', 65], ['Jun', 45],
    ['Jul', 15], ['Aug', 32], ['Sep', 60], ['Oct', 90], ['Nov', 55], ['Dec', 40],
  ].map(([label, value]) => ({ label: label as string, value: value as number }));
  readonly peak = Math.max(...this.months.map(m => m.value));
  announcement = '';

  constructor(public data: DataService, private snack: MatSnackBar) {}

  get stats() {
    return [
      { label: 'Accounts', value: this.data.accounts.filter(a => !a.archived).length, icon: 'group', link: '/manage-account' },
      { label: 'Partnerships', value: this.data.partners.length, icon: 'handshake', link: '/partnership' },
      { label: 'Upcoming programs', value: this.data.programs.length, icon: 'event', link: '/program' },
      { label: 'MOAs needing attention', value: this.attention.length, icon: 'notification_important', link: '/partnership' },
    ];
  }

  get attention() {
    return this.data.partners
      .map(partner => ({ partner, status: partnerStatus(partner) }))
      .filter(item => item.status.label !== 'Active')
      .sort((a, b) => a.partner.end.getTime() - b.partner.end.getTime());
  }

  publish() {
    if (!this.announcement.trim()) return;
    this.announcement = '';
    this.snack.open('Demo only: the announcement was not sent.', 'OK');
  }
}
