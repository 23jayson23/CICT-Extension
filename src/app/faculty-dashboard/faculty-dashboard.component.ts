import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DataService, Program } from '../core/data.service';
import { ModalAddEventComponent } from './modal-add-event/modal-add-event.component';

@Component({
  selector: 'app-faculty-dashboard',
  templateUrl: './faculty-dashboard.component.html',
})
export class FacultyDashboardComponent {
  constructor(public data: DataService, private dialog: MatDialog, private snack: MatSnackBar) {}

  addEvent() {
    this.dialog.open<ModalAddEventComponent, unknown, Program>(ModalAddEventComponent, { width: '520px', maxWidth: '94vw', ariaLabel: 'Add event' })
      .afterClosed()
      .subscribe(program => {
        if (!program) return;
        this.data.programs.unshift(program);
        this.snack.open('Event added.', 'OK');
      });
  }
}
