import {Component, Inject} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {TeacherService} from "../../services/teacher.service";
import {MAT_DIALOG_DATA, MatDialogModule, MatDialogRef} from "@angular/material/dialog";
import {Role} from "../../model/Role";
import {CommonModule} from "@angular/common";
import {MatFormFieldModule} from "@angular/material/form-field";
import {MatInputModule} from "@angular/material/input";
import {MatSelectModule} from "@angular/material/select";
import {MatButtonModule} from "@angular/material/button";

@Component({
  selector: 'app-update-teacher',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule
  ],
  templateUrl: './update-teacher.component.html',
  styleUrl: './update-teacher.component.css'
})
export class UpdateTeacherComponent {
  teacherForm: FormGroup;
  constructor(
    private fb: FormBuilder,
    private teacherService: TeacherService,
    public dialogRef: MatDialogRef<UpdateTeacherComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { teacher: any }
  ) {
    this.teacherForm = this.fb.group({
      username: [null, [Validators.minLength(3)]],
      password: [null, [Validators.minLength(6)]],
      firstName: [null],
      lastName: [null],
      email: [null, [Validators.email]],
      title:[null],
      employeeId:[null]
    });
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  onSave(): void {
    if (this.teacherForm.valid) {
      const formValue = this.teacherForm.value;
      const teacher = {
        ...this.data.teacher,
        ...formValue

      };
      this.teacherService.updateTeacher(this.data.teacher.id, teacher).subscribe(
        () => {
          this.dialogRef.close(this.teacherForm.value);
        },
        error => {
          console.error('Error updating teacher:', error);
        }
      );
    }
  }
}
