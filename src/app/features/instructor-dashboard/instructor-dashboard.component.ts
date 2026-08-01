import { Component } from '@angular/core';
import { EnrollmentListComponent } from '../enrollment-list/enrollment-list.component';
import { EnrollmentSummaryComponent } from '../enrollment-summary/enrollment-summary.component';

@Component({
  selector: 'app-instructor-dashboard',
  standalone: true,
  imports: [EnrollmentListComponent, EnrollmentSummaryComponent],
  templateUrl: './instructor-dashboard.component.html'
})
export class InstructorDashboardComponent {}