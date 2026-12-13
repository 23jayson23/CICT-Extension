import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { Program } from '../../core/data.service';
import { dateOrder } from '../../core/date-order.validator';

@Component({
  selector: 'app-modal-add-event',
  templateUrl: './modal-add-event.component.html',
})
export class ModalAddEventComponent {
  readonly form = this.fb.nonNullable.group({
    title: ['', Validators.required],
    start: ['', Validators.required],
    end: ['', Validators.required],
    place: ['', Validators.required],
    lead: ['', Validators.required],
  }, { validators: dateOrder });

  constructor(private fb: FormBuilder, private ref: MatDialogRef<ModalAddEventComponent, Program>) {}

  close() {
    this.ref.close();
  }

  save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const value = this.form.getRawValue();
    this.ref.close({ ...value, start: new Date(value.start), end: new Date(value.end) });
  }
}
