// import { Component, inject, signal, ChangeDetectionStrategy } from '@angular/core';
// import {
//   FormBuilder,
//   FormControl,
//   Validators,
//   ReactiveFormsModule,
//   FormArray,
// } from '@angular/forms';

// @Component({
//   selector: 'app-enrollment-form',
//   standalone: true,
//   imports: [ReactiveFormsModule], // Required—without this, Angular does not recognize form directives.
//   templateUrl: './enrollment-form.component.html',
//   changeDetection: ChangeDetectionStrategy.Eager,
//   styleUrl: './enrollment-form.component.scss',
// })
// export class EnrollmentFormComponent {
//   // inject(FormBuilder) is Angular's way of requesting a service.
//   // It is similar to constructor injection in .NET (like injecting ILogger in a C# class).
//   // The "private" keyword means only this class can access it.
//   private fb = inject(FormBuilder);

//   // A signal to track whether the form was submitted
//   // (for showing a success message).
//   submitted = signal(false);

//   // fb.nonNullable.group({...}) creates a form object in TypeScript code.
//   // "nonNullable" ensures that all values are typed as 'string'
//   // instead of 'string | null'. This saves you from writing
//   // null-checking code everywhere.
//   //
//   // Each field is defined as: [defaultValue, validators]
//   // Validators are rules that the value must pass before
//   // the form is considered valid.
//   form = this.fb.nonNullable.group({
//     studentId: ['', [Validators.required, Validators.pattern('^STU-[0-9]{4}$')]],
//     // ^^ Default value is an empty string.
//     // ^^ Two validators:
//     //    - Field is required.
//     //    - Must match the pattern STU-1234.

//     courseId: ['', Validators.required],

//     // Pre-filled with a default term.
//     term: ['Fall 2026', Validators.required],

//     // Optional field (no validators).
//     notes: [''],

//     // Starts empty. User adds rows dynamically.
//     backupCourses: this.fb.array<FormControl<string>>([]),
//   });

//   // "get backups()" is a TypeScript property accessor.
//   // It looks like a variable but actually runs a function.
//   // This is a shortcut so you can write:
//   //   this.backups
//   // instead of:
//   //   this.form.controls.backupCourses
//   get backups() {
//     return this.form.controls.backupCourses;
//   }

//   // Adds a new empty text input to the backup courses array.
//   addBackup() {
//     this.backups.push(
//       this.fb.control('', {
//         nonNullable: true,
//         validators: Validators.required,
//       }),
//     );
//   }

//   // Removes a specific backup course row by its position in the array.
//   removeBackup(index: number) {
//     this.backups.removeAt(index);
//   }

//   submit() {
//     if (this.form.valid) {
//       // getRawValue() extracts the full form data as a JSON object.
//       // IMPORTANT:
//       // Do NOT use .value here. If any field is disabled,
//       // .value silently drops that field from the object.
//       // getRawValue() always includes every field.
//       const payload = this.form.getRawValue();

//       console.log('Enrollment payload:', payload);
//       this.submitted.set(true);
//     } else {
//       // markAllAsTouched() forces Angular to show validation errors
//       // on every field.
//       // Without this call, Angular only shows errors on fields
//       // the user has interacted with.
//       this.form.markAllAsTouched();
//     }
//   }
// }

            ///////////////// 2222222
            
// import { Component, inject, signal } from "@angular/core";
// import { FormBuilder, Validators, ReactiveFormsModule } from "@angular/forms";
// import { Router } from '@angular/router';
// import { EnrollmentService } from '../../services/enrollment.service';

// @Component({
//   selector: "app-enrollment-form",
//   standalone: true,
//   imports: [ReactiveFormsModule],
//   templateUrl: "./enrollment-form.component.html",
// })
// export class EnrollmentFormComponent {
//   private fb = inject(FormBuilder);
//   private api = inject(EnrollmentService);
//   private router = inject(Router);

//   submitted = signal(false);
//   submitting = signal(false);
//   serverError = signal<string | null>(null);

//   form = this.fb.nonNullable.group({
//     studentId: ["", [Validators.required, Validators.pattern("^[0-9]+$")]],
//     courseCode: ["", [Validators.required, Validators.pattern("^[A-Z]{3}-[0-9]{3}$")]],
//   });

//   submit() {
//     if (this.form.invalid) {
//       this.form.markAllAsTouched();
//       return;
//     }

//     this.submitting.set(true);
//     this.serverError.set(null);

//     const { studentId, courseCode } = this.form.getRawValue();

//     this.api.create({ studentId: Number(studentId), courseCode }).subscribe({
//       next: () => {
//         this.submitting.set(false);
//         this.submitted.set(true);
//         // Navigate to the instructor dashboard — EnrollmentListComponent's
//         // ngOnInit fires fresh on this navigation, re-running loadEnrollments()
//         // and picking up the new Pending row from the real database.
//         setTimeout(() => this.router.navigateByUrl('/instructor'), 1200);
//       },
//       error: (err) => {
//         this.submitting.set(false);
//         this.serverError.set(err.error?.detail ?? 'Enrollment failed. Check the student ID and course code.');
//       },
//     });
//   }
// }



// // claude :
// import { Component, inject, signal } from "@angular/core";
// import { FormBuilder, Validators, ReactiveFormsModule } from "@angular/forms";
// import { Router } from '@angular/router';
// import { EnrollmentService } from '../../services/enrollment.service';

// @Component({
//   selector: "app-enrollment-form",
//   standalone: true,
//   imports: [ReactiveFormsModule],
//   templateUrl: "./enrollment-form.component.html",
// })
// export class EnrollmentFormComponent {
//   private fb = inject(FormBuilder);
//   private api = inject(EnrollmentService);
//   private router = inject(Router);

//   submitted = signal(false);
//   submitting = signal(false);
//   serverError = signal<string | null>(null);

//   form = this.fb.nonNullable.group({
//     studentId: ["", [Validators.required, Validators.pattern("^[0-9]+$")]],
//     courseCode: ["", [Validators.required, Validators.pattern("^[A-Z]{3}-[0-9]{3}$")]],
//   });

//   submit() {
//     if (this.form.invalid) {
//       this.form.markAllAsTouched();
//       return;
//     }

//     this.submitting.set(true);
//     this.serverError.set(null);

//     const { studentId, courseCode } = this.form.getRawValue();

//     // TODO: exact call finalized once EnrollmentsController's real route is confirmed
//     this.api.create(Number(studentId), courseCode).subscribe({
//       next: () => {
//         this.submitting.set(false);
//         this.submitted.set(true);
//         setTimeout(() => this.router.navigateByUrl('/instructor'), 1200);
//       },
//       error: (err) => {
//         this.submitting.set(false);
//         this.serverError.set(err.error?.detail ?? 'Enrollment failed. Check the student ID and course code.');
//       },
//     });
//   }
// }

import { Component, inject, signal } from "@angular/core";
import { FormBuilder, Validators, ReactiveFormsModule } from "@angular/forms";
import { Router } from '@angular/router';
import { EnrollmentService } from '../../services/enrollment.service';

@Component({
  selector: "app-enrollment-form",
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: "./enrollment-form.component.html",
})
export class EnrollmentFormComponent {
  private fb = inject(FormBuilder);
  private api = inject(EnrollmentService);
  private router = inject(Router);

  submitted = signal(false);
  submitting = signal(false);
  serverError = signal<string | null>(null);

  form = this.fb.nonNullable.group({
    studentId: ["", [Validators.required, Validators.pattern("^[0-9]+$")]],
    courseCode: ["", [Validators.required, Validators.pattern("^[A-Z]{3}-[0-9]{3}$")]],
  });

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting.set(true);
    this.serverError.set(null);

    const { studentId, courseCode } = this.form.getRawValue();

    // TODO: exact call finalized once EnrollmentsController's real route is confirmed
    this.api.create(Number(studentId), courseCode).subscribe({
      next: () => {
        this.submitting.set(false);
        this.submitted.set(true);
        setTimeout(() => this.router.navigateByUrl('/instructor'), 1200);
      },
      error: (err) => {
        this.submitting.set(false);
        this.serverError.set(err.error?.detail ?? 'Enrollment failed. Check the student ID and course code.');
      },
    });
  }
}