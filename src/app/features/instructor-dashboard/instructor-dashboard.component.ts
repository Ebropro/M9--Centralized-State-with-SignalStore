import { Component, inject, OnInit } from '@angular/core';
import { EnrollmentListComponent } from '../enrollment-list/enrollment-list.component';
import { EnrollmentSummaryComponent } from '../enrollment-summary/enrollment-summary.component';
import { AnalyticsChartComponent } from '../../ui/analytics-chart/analytics-chart.component';
import { EnrollmentStore } from '../../store/enrollment.store';

@Component({
  selector: 'app-instructor-dashboard',
  standalone: true,
  imports: [EnrollmentListComponent, EnrollmentSummaryComponent, AnalyticsChartComponent],
  templateUrl: './instructor-dashboard.component.html'
})
export class InstructorDashboardComponent implements OnInit {
  store = inject(EnrollmentStore);

  ngOnInit() {
    this.store.listenForLiveUpdates();
  }
}









// import { Component } from '@angular/core';
// import { EnrollmentListComponent } from '../enrollment-list/enrollment-list.component';
// import { EnrollmentSummaryComponent } from '../enrollment-summary/enrollment-summary.component';
// import { AnalyticsChartComponent } from '../../ui/analytics-chart/analytics-chart.component';
// import { EnrollmentStore } from '../../store/enrollment.store';
// import { inject } from '@angular/core';

// @Component({
//   selector: 'app-instructor-dashboard',
//   standalone: true,
//   imports: [EnrollmentListComponent, EnrollmentSummaryComponent, AnalyticsChartComponent],
//   templateUrl: './instructor-dashboard.component.html'
// })
// export class InstructorDashboardComponent {
//   // Needed here so the @defer block below can pass store.entities() as data,
//   // without EnrollmentListComponent/EnrollmentSummaryComponent needing to
//   // change at all — they already inject the store independently.
//   store = inject(EnrollmentStore);
  
// }

