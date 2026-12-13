import { NgModule } from '@angular/core';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule, MAT_SNACK_BAR_DEFAULT_OPTIONS } from '@angular/material/snack-bar';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ShellComponent } from './layout/shell.component';
import { AdminComponent } from './admin/admin.component';
import { SignInFacultyComponent } from './sign-in-faculty/sign-in-faculty.component';
import { SignUpFacultyComponent } from './sign-up-faculty/sign-up-faculty.component';
import { ProgramComponent } from './program/program.component';
import { AdminManageAccountComponent } from './admin-manage-account/admin-manage-account.component';
import { PartnershipComponent } from './partnership/partnership.component';
import { FacultyDashboardComponent } from './faculty-dashboard/faculty-dashboard.component';
import { ModalAddEventComponent } from './faculty-dashboard/modal-add-event/modal-add-event.component';

@NgModule({
  declarations: [
    AppComponent,
    ShellComponent,
    AdminComponent,
    SignInFacultyComponent,
    SignUpFacultyComponent,
    ProgramComponent,
    AdminManageAccountComponent,
    PartnershipComponent,
    FacultyDashboardComponent,
    ModalAddEventComponent,
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatSnackBarModule,
  ],
  providers: [
    { provide: MAT_SNACK_BAR_DEFAULT_OPTIONS, useValue: { duration: 3000 } },
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
