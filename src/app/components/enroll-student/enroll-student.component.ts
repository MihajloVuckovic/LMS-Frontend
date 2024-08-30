import { Component } from '@angular/core';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from "@angular/forms";
import {ExamService} from "../../services/exam.service";
import {Router} from "@angular/router";
import {EnrollmentService} from "../../services/enrollment.service";
import {MatFormFieldModule} from "@angular/material/form-field";
import {MatInputModule} from "@angular/material/input";
import {MatDatepickerModule, MatDatepickerToggle} from "@angular/material/datepicker";
import {MatNativeDateModule} from "@angular/material/core";
import {MatButtonModule} from "@angular/material/button";
import {NgIf} from "@angular/common";

@Component({
  selector: 'app-enroll-student',
  standalone: true,
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatDatepickerToggle,
    ReactiveFormsModule,
    FormsModule,
    MatButtonModule,
    NgIf],
  templateUrl: './enroll-student.component.html',
  styleUrl: './enroll-student.component.css'
})
export class EnrollStudentComponent {
  registerForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private enrollmentService: EnrollmentService,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      course_id:['',[Validators.required]],
      student_id:['',[Validators.required]],
      year:['',[Validators.required]]

    });
  }

  onSubmit(): void {
    if (this.registerForm.valid) {
      const formValue = this.registerForm.value;
      const enrollment = {
        ...formValue
      };

      this.enrollmentService.addEnrollment(enrollment).subscribe(
        () => {
          this.router.navigate(['/universities']);
        },
        error => {
          console.error('Error adding an enrollment', error);
        }
      );
    }
  }
}
