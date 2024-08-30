import {Component, Inject} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {MatFormField, MatFormFieldModule} from "@angular/material/form-field";
import {MatOption, MatSelect, MatSelectModule} from "@angular/material/select";
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogContent, MatDialogModule,
  MatDialogRef,
  MatDialogTitle
} from "@angular/material/dialog";
import {MatInput, MatInputModule} from "@angular/material/input";
import {MatButton, MatButtonModule} from "@angular/material/button";
import {CommonModule} from "@angular/common";
import {ExamService} from "../../services/exam.service";

@Component({
  selector: 'app-add-grade-dialog',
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
  templateUrl: './add-grade-dialog.component.html',
  styleUrl: './add-grade-dialog.component.css'
})
export class AddGradeDialogComponent {
  gradeForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private examService: ExamService,
    public dialogRef: MatDialogRef<AddGradeDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { exam: any }
  ) {
    this.gradeForm = this.fb.group({
      obtainedPoints: [null, Validators.required],
      grade: [null, Validators.required],
      passed: [null, Validators.required]
    });
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  onSave(): void {
    if (this.gradeForm.valid) {
      const updatedExam = {
        ...this.data.exam,
        ...this.gradeForm.value
      };
      this.examService.updateExam(this.data.exam.id, updatedExam).subscribe(
        () => {
          this.dialogRef.close(this.gradeForm.value);
        },
        error => {
          console.error('Error grading the exam:', error);
        }
      );
    }
  }
}
