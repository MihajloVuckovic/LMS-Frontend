import {Component, Inject} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {SubjectService} from "../../services/subject.service";
import {MAT_DIALOG_DATA, MatDialogModule, MatDialogRef} from "@angular/material/dialog";
import {UpdateStaffComponent} from "../update-staff/update-staff.component";
import {CommonModule} from "@angular/common";
import {MatFormFieldModule} from "@angular/material/form-field";
import {MatInputModule} from "@angular/material/input";
import {MatSelectModule} from "@angular/material/select";
import {MatButtonModule} from "@angular/material/button";

@Component({
  selector: 'app-update-subject',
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
  templateUrl: './update-subject.component.html',
  styleUrl: './update-subject.component.css'
})
export class UpdateSubjectComponent {
  subjectForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private subjectService: SubjectService,
    public dialogRef: MatDialogRef<UpdateSubjectComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { subject: any }
  ) {
    this.subjectForm = this.fb.group({
      name: [null],
      syllabus: [null],
      course_id: [null],
      teacher_id: [null],
      ectsPoints:[null]
    });
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  onSave(): void {
    if (this.subjectForm.valid) {
      const formValue = this.subjectForm.value;
      const subject = {
        ...this.data.subject,
        ...formValue
      };
      this.subjectService.updateSubject(this.data.subject.id, subject).subscribe(
        () => {
          this.dialogRef.close(this.subjectForm.value);
        },
        error => {
          console.error('Error updating subject:', error);
        }
      );
    }
  }
}
