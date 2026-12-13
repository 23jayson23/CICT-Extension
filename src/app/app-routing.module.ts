import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { SignInFacultyComponent } from './sign-in-faculty/sign-in-faculty.component';
import { SignUpFacultyComponent } from './sign-up-faculty/sign-up-faculty.component';
import { AdminComponent } from './admin/admin.component';
import { ProgramComponent } from './program/program.component';
import { AdminManageAccountComponent } from './admin-manage-account/admin-manage-account.component';
import { PartnershipComponent } from './partnership/partnership.component';
import { FacultyDashboardComponent } from './faculty-dashboard/faculty-dashboard.component';
import { ShellComponent } from './layout/shell.component';

const routes: Routes = [
  { path: '', pathMatch: 'full', component: SignInFacultyComponent },
  { path: 'sign-in', component: SignInFacultyComponent },
  { path: 'sign-up', component: SignUpFacultyComponent },
  {
    path: '',
    component: ShellComponent,
    data: { role: 'admin' },
    children: [
      { path: 'admin-page', component: AdminComponent, data: { title: 'Dashboard' } },
      { path: 'program', component: ProgramComponent, data: { title: 'Program Management' } },
      { path: 'manage-account', component: AdminManageAccountComponent, data: { title: 'Manage Accounts' } },
      { path: 'partnership', component: PartnershipComponent, data: { title: 'Partnerships' } },
    ],
  },
  {
    path: '',
    component: ShellComponent,
    data: { role: 'faculty' },
    children: [
      { path: 'faculty', component: FacultyDashboardComponent, data: { title: 'Programs' } },
    ],
  },
  { path: '**', redirectTo: '' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
