import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sign-up-faculty',
  templateUrl: './sign-up-faculty.component.html',
})
export class SignUpFacultyComponent {
  readonly form = this.fb.nonNullable.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    username: ['', Validators.required],
    password: ['', [Validators.required, Validators.minLength(8)]],
  });

  constructor(private fb: FormBuilder, private router: Router, private snack: MatSnackBar) {}

  invalid(name: 'firstName' | 'lastName' | 'username' | 'password') {
    const control = this.form.controls[name];
    return control.touched && control.invalid;
  }

  createAccount() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    // Nothing is stored yet: there is no backend to register against.
    this.snack.open('Demo only: no account was saved.', 'OK');
    this.router.navigate(['sign-in']);
  }
}
