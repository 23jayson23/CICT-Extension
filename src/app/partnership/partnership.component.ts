import { Component } from '@angular/core';
import { FormBuilder, FormGroupDirective, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DataService, Partner, partnerStatus } from '../core/data.service';
import { dateOrder } from '../core/date-order.validator';

@Component({
  selector: 'app-partnership',
  templateUrl: './partnership.component.html',
})
export class PartnershipComponent {
  readonly form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    contact: ['', Validators.required],
    start: ['', Validators.required],
    end: ['', Validators.required],
    contactPerson: ['', Validators.required],
    address: ['', Validators.required],
    details: [''],
  }, { validators: dateOrder });
  readonly status = partnerStatus;
  query = '';

  constructor(private fb: FormBuilder, public data: DataService, private snack: MatSnackBar) {}

  get partners() {
    const q = this.query.trim().toLowerCase();
    return this.data.partners.filter(p => `${p.name} ${p.contactPerson} ${p.address}`.toLowerCase().includes(q));
  }

  invalid(name: 'name' | 'contact' | 'start' | 'end' | 'contactPerson' | 'address') {
    const control = this.form.controls[name];
    return control.touched && control.invalid;
  }

  initials(name: string) {
    return name.split(/\s+/).slice(0, 2).map(word => word[0]).join('').toUpperCase();
  }

  submit(formRef: FormGroupDirective) {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const value = this.form.getRawValue();
    const id = Math.max(0, ...this.data.partners.map(p => p.id)) + 1;
    this.data.partners.unshift({ ...value, id, start: new Date(value.start), end: new Date(value.end) });
    formRef.resetForm();
    this.snack.open('Partnership added.', 'OK');
  }

  /** Extends the MOA by one year from its end date, or from today if it has already lapsed. */
  renew(partner: Partner) {
    const end = new Date(Math.max(partner.end.getTime(), Date.now()));
    end.setFullYear(end.getFullYear() + 1);
    partner.end = end;
    this.snack.open(`${partner.name} renewed for one year.`, 'OK');
  }
}
