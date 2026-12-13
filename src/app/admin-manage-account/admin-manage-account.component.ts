import { Component } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Account, DataService, Role } from '../core/data.service';

@Component({
  selector: 'app-admin-manage-account',
  templateUrl: './admin-manage-account.component.html',
})
export class AdminManageAccountComponent {
  readonly roles: Role[] = ['Super Admin', 'Admin', 'Basic'];
  readonly pageSize = 8;
  query = '';
  showArchived = false;
  page = 1;

  constructor(private data: DataService, private snack: MatSnackBar) {}

  get filtered() {
    const q = this.query.trim().toLowerCase();
    return this.data.accounts.filter(a =>
      a.archived === this.showArchived &&
      `${a.firstName} ${a.lastName} ${a.email} ${a.role}`.toLowerCase().includes(q));
  }

  get pageCount() {
    return Math.max(1, Math.ceil(this.filtered.length / this.pageSize));
  }

  /** `page` clamped, so archiving the last row on a page does not leave an empty view. */
  get currentPage() {
    return Math.min(this.page, this.pageCount);
  }

  get rows() {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filtered.slice(start, start + this.pageSize);
  }

  toggleActive(account: Account) {
    account.active = !account.active;
    this.snack.open(`${account.firstName} ${account.lastName} ${account.active ? 'activated' : 'deactivated'}.`, 'OK');
  }

  toggleArchived(account: Account) {
    account.archived = !account.archived;
    this.snack.open(`${account.firstName} ${account.lastName} ${account.archived ? 'archived' : 'restored'}.`, 'OK');
  }

  trackById(_: number, account: Account) {
    return account.id;
  }
}
