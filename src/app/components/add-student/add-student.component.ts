import { Component } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {TeacherService} from "../../services/teacher.service";
import {MatDialogActions, MatDialogContent, MatDialogRef, MatDialogTitle} from "@angular/material/dialog";
import {AddGradeDialogComponent} from "../add-grade-dialog/add-grade-dialog.component";
import {Role} from "../../model/Role";
import {StudentService} from "../../services/student.service";
import {MatButton} from "@angular/material/button";
import {MatFormField, MatLabel} from "@angular/material/form-field";
import {MatInput} from "@angular/material/input";

@Component({
  selector: 'app-add-student',
  standalone: true,
  imports: [
    MatButton,
    MatDialogActions,
    MatDialogContent,
    MatDialogTitle,
    MatFormField,
    MatInput,
    MatLabel,
    ReactiveFormsModule
  ],
  templateUrl: './add-student.component.html',
  styleUrl: './add-student.component.css'
})
export class AddStudentComponent {
  studentForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private studentService: StudentService,
    public dialogRef: MatDialogRef<AddStudentComponent>,
  ) {
    this.studentForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      averageGrade:['', [Validators.required]],
      ectsPoints:['', Validators.required],
      enrollmentYear:['', Validators.required],
      indexNumber:['', Validators.required]
    });
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  onSave(): void {
    if (this.studentForm.valid) {
      const formValue = this.studentForm.value;
      const student = {
        ...formValue,
        role: Role.ROLE_STUDENT
      };
      this.studentService.addStudent(student).subscribe(
        () => {
          this.dialogRef.close(this.studentForm.value);
        },
        error => {
          console.error('Error creating student:', error);
        }
      );
    }
  }
}
