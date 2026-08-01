import { rxResource } from '@angular/core/rxjs-interop';
import { CourseService } from '../../services/course.service';
import {
  inject,
  Component,
  signal,
  computed,
  effect,
  ChangeDetectionStrategy,
} from '@angular/core';
import { CourseCardComponent } from '../../ui/course-card/course-card.component';
import { Course } from '../../models/course.model';

// The @Component decorator tells Angular:
// "This class is a visual component."
@Component({
  selector: 'app-student-dashboard',
  standalone: true,
  imports: [CourseCardComponent],
  templateUrl: './student-dashboard.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './student-dashboard.component.scss',
})
export class StudentDashboardComponent {
  // Angular injects the CourseService singleton instance
  private api = inject(CourseService);

  // Student information
  studentName = signal('Liya Kebede');

  earnedCredits = signal(45);

  // Automatically changes when earnedCredits changes
  graduationStatus = computed(() =>
    this.earnedCredits() >= 120 ? 'Eligible for Graduation' : 'In Progress',
  );

  // Live API course catalogue
  coursesResource = rxResource({
    stream: () => this.api.getAll(),
  });

  // Stores the selected course after clicking Enroll
  selectedCourse = signal<Course | null>(null);

  // Controls whether the notification toast is visible
  showEnrollmentToast = signal(false);

  constructor() {
    // Watches selectedCourse changes
    // When a new enrollment happens:
    // 1. Show toast
    // 2. Hide automatically after 4 seconds

    effect(() => {
      const course = this.selectedCourse();

      if (course) {
        this.showEnrollmentToast.set(true);

        setTimeout(() => {
          this.showEnrollmentToast.set(false);
        }, 4000);
      }
    });
  }

  // Adds 3 credits when registering
  registerForClass() {
    this.earnedCredits.update((c) => c + 3);
  }

  // Called when the Enroll button on a course card is clicked
  handleEnroll(course: Course) {
    this.selectedCourse.set(course);

    console.log('Enrollment requested for:', course.title);
  }
}
