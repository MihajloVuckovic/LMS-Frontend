import { Component } from '@angular/core';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from "@angular/forms";
import {UserService} from "../../services/user.service";
import {Router} from "@angular/router";
import {Role} from "../../model/Role";
import {ExamService} from "../../services/exam.service";
import {MatButton, MatButtonModule} from "@angular/material/button";
import {MatError, MatFormField, MatFormFieldModule, MatLabel} from "@angular/material/form-field";
import {MatInput, MatInputModule} from "@angular/material/input";
import {NgIf} from "@angular/common";
import {
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerModule,
  MatDatepickerToggle
} from "@angular/material/datepicker";
import {MatNativeDateModule} from "@angular/material/core";

@Component({
  selector: 'app-evaluation-instrument',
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
    NgIf
  ],
  templateUrl: './evaluation-instrument.component.html',
  styleUrl: './evaluation-instrument.component.css'
})
export class EvaluationInstrumentComponent {
  registerForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private examService: ExamService,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      type: ['', [Validators.required]],
      maxPoints:['',[Validators.required]],
      date:['',[Validators.required]],
      subject_id:['',[Validators.required]],
      student_id:['',[Validators.required]]

    });
  }

  onSubmit(): void {
    if (this.registerForm.valid) {
      const formValue = this.registerForm.value;
      const exam = {
        ...formValue
      };

      this.examService.addExam(exam).subscribe(
        () => {
          this.router.navigate(['/universities']);
        },
        error => {
          console.error('Error adding an evaluation instrument', error);
        }
      );
    }
  }
}
