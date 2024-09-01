import { Component } from '@angular/core';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from "@angular/forms";
import {StudentService} from "../../services/student.service";
import {MatDialogActions, MatDialogContent, MatDialogRef, MatDialogTitle} from "@angular/material/dialog";
import {Role} from "../../model/Role";
import {SubjectService} from "../../services/subject.service";
import {MatButton} from "@angular/material/button";
import {MatFormField, MatLabel} from "@angular/material/form-field";
import {MatInput} from "@angular/material/input";

@Component({
  selector: 'app-add-subject',
  standalone: true,
  imports: [
    FormsModule,
    MatButton,
    MatDialogActions,
    MatDialogContent,
    MatDialogTitle,
    MatFormField,
    MatInput,
    MatLabel,
    ReactiveFormsModule
  ],
  templateUrl: './add-subject.component.html',
  styleUrl: './add-subject.component.css'
})
export class AddSubjectComponent {
  subjectForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private subjectService: SubjectService,
    public dialogRef: MatDialogRef<AddSubjectComponent>,
  ) {
    this.subjectForm = this.fb.group({
      name: ['', [Validators.required]],
      syllabus: ['', [Validators.required]],
      course_id: ['', Validators.required],
      teacher_id: ['', Validators.required],
      ectsPoints:['', Validators.required]
    });
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  onSave(): void {
    if (this.subjectForm.valid) {
      const formValue = this.subjectForm.value;
      const subject = {
        ...formValue,
      };
      this.subjectService.addSubject(subject).subscribe(
        () => {
          this.dialogRef.close(this.subjectForm.value);
        },
        error => {
          console.error('Error creating subject:', error);
        }
      );
    }
  }
}
