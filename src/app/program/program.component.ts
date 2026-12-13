import { Component } from '@angular/core';
import { FormBuilder, FormGroupDirective, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DataService } from '../core/data.service';
import { dateOrder } from '../core/date-order.validator';

@Component({
  selector: 'app-program',
  templateUrl: './program.component.html',
})
export class ProgramComponent {
  readonly form = this.fb.nonNullable.group({
    title: ['', Validators.required],
    start: ['', Validators.required],
    end: ['', Validators.required],
    place: ['', Validators.required],
    details: [''],
    lead: ['', Validators.required],
    members: [''],
  }, { validators: dateOrder });
  readonly photos = [1, 2, 3, 4].map(n => `assets/image/event-${n}.jpg`);
  query = '';

  constructor(private fb: FormBuilder, public data: DataService, private snack: MatSnackBar) {}

  get participants() {
    const q = this.query.trim().toLowerCase();
    return this.data.participants.filter(p => `${p.id} ${p.name} ${p.section}`.toLowerCase().includes(q));
  }

  invalid(name: 'title' | 'start' | 'end' | 'place' | 'lead') {
    const control = this.form.controls[name];
    return control.touched && control.invalid;
  }

  post(formRef: FormGroupDirective) {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { title, start, end, place, lead } = this.form.getRawValue();
    this.data.programs.unshift({ title, place, lead, start: new Date(start), end: new Date(end) });
    formRef.resetForm();
    this.snack.open('Program posted.', 'OK');
  }
}
