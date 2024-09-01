import {Component, Inject} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {StudentService} from "../../services/student.service";
import {MAT_DIALOG_DATA, MatDialogModule, MatDialogRef} from "@angular/material/dialog";
import {Role} from "../../model/Role";
import {CommonModule} from "@angular/common";
import {MatFormFieldModule} from "@angular/material/form-field";
import {MatInputModule} from "@angular/material/input";
import {MatSelectModule} from "@angular/material/select";
import {MatButtonModule} from "@angular/material/button";

@Component({
  selector: 'app-update-student',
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
  templateUrl: './update-student.component.html',
  styleUrl: './update-student.component.css'
})
export class UpdateStudentComponent {
  studentForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private studentService: StudentService,
    public dialogRef: MatDialogRef<UpdateStudentComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { student: any }
  ) {
    this.studentForm = this.fb.group({
      username: [null, [Validators.minLength(3)]],
      password: [null, [Validators.minLength(6)]],
      firstName: [null],
      lastName: [null],
      email: [null, [Validators.email]],
      averageGrade:[null],
      ectsPoints:[null],
      enrollmentYear:[null],
      indexNumber:[null]
    });
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  onSave(): void {
    if (this.studentForm.valid) {
      const formValue = this.studentForm.value;
      const student = {
        ...this.data.student,
        ...formValue

      };
      this.studentService.updateStudent(this.data.student.id, student).subscribe(
        () => {
          this.dialogRef.close(this.studentForm.value);
        },
        error => {
          console.error('Error updating student:', error);
        }
      );
    }
  }
}
