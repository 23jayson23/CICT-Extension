import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/** Flags the group when the `end` control is earlier than the `start` control. */
export const dateOrder: ValidatorFn = (group: AbstractControl): ValidationErrors | null => {
  const start = group.get('start')?.value;
  const end = group.get('end')?.value;
  return start && end && new Date(end) < new Date(start) ? { dateOrder: true } : null;
};
