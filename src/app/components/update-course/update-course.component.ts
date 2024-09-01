import {Component, Inject} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {CourseService} from "../../services/course.service";
import {MAT_DIALOG_DATA, MatDialogModule, MatDialogRef} from "@angular/material/dialog";
import {CommonModule} from "@angular/common";
import {MatFormFieldModule} from "@angular/material/form-field";
import {MatInputModule} from "@angular/material/input";
import {MatSelectModule} from "@angular/material/select";
import {MatButtonModule} from "@angular/material/button";

@Component({
  selector: 'app-update-course',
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
  templateUrl: './update-course.component.html',
  styleUrl: './update-course.component.css'
})
export class UpdateCourseComponent {
  courseForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private courseService: CourseService,
    public dialogRef: MatDialogRef<UpdateCourseComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { course: any }
  ) {
    this.courseForm = this.fb.group({
      name: [null],
      description: [null],
      faculty_id:[null]
    });
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  onSave(): void {
    if (this.courseForm.valid) {
      const formValue = this.courseForm.value;
      const course = {
        ...this.data.course,
        ...formValue

      };
      this.courseService.updateCourse(this.data.course.id, course).subscribe(
        () => {
          this.dialogRef.close(this.courseForm.value);
        },
        error => {
          console.error('Error updating course:', error);
        }
      );
    }
  }
}
