import {Component, Inject} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {ExamService} from "../../services/exam.service";
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from "@angular/material/dialog";
import {AddGradeDialogComponent} from "../add-grade-dialog/add-grade-dialog.component";
import {TeacherService} from "../../services/teacher.service";
import {Role} from "../../model/Role";
import {MatButton} from "@angular/material/button";
import {MatFormField, MatLabel} from "@angular/material/form-field";
import {MatInput} from "@angular/material/input";
import {MatOption} from "@angular/material/core";
import {MatSelect} from "@angular/material/select";

@Component({
  selector: 'app-add-teacher',
  standalone: true,
  imports: [
    MatButton,
    MatDialogActions,
    MatDialogContent,
    MatDialogTitle,
    MatFormField,
    MatInput,
    MatLabel,
    MatOption,
    MatSelect,
    ReactiveFormsModule
  ],
  templateUrl: './add-teacher.component.html',
  styleUrl: './add-teacher.component.css'
})
export class AddTeacherComponent {
  teacherForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private teacherService: TeacherService,
    public dialogRef: MatDialogRef<AddTeacherComponent>,
  ) {
    this.teacherForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      title:['', [Validators.required]],
      employeeId:['', Validators.required]
    });
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  onSave(): void {
    if (this.teacherForm.valid) {
      const formValue = this.teacherForm.value;
      const teacher = {
        ...formValue,
        role: Role.ROLE_TEACHER
      };
      this.teacherService.addTeacher(teacher).subscribe(
        () => {
          this.dialogRef.close(this.teacherForm.value);
        },
        error => {
          console.error('Error creating teacher:', error);
        }
      );
    }
  }
}
