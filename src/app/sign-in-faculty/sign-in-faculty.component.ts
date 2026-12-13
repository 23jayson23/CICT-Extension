import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sign-in-faculty',
  templateUrl: './sign-in-faculty.component.html',
})
export class SignInFacultyComponent {
  readonly form = this.fb.nonNullable.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
  });
  showPassword = false;

  constructor(private fb: FormBuilder, private router: Router, private snack: MatSnackBar) {}

  login() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    // No authentication yet: any non-empty credentials open the admin dashboard.
    this.router.navigate(['admin-page']);
  }

  forgotPassword() {
    this.snack.open('Password reset is not available yet.', 'OK');
  }
}
