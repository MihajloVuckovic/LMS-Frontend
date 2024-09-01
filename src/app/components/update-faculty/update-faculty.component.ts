import {Component, Inject} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {FacultyService} from "../../services/faculty.service";
import {MAT_DIALOG_DATA, MatDialogModule, MatDialogRef} from "@angular/material/dialog";
import {CommonModule} from "@angular/common";
import {MatFormFieldModule} from "@angular/material/form-field";
import {MatInputModule} from "@angular/material/input";
import {MatSelectModule} from "@angular/material/select";
import {MatButtonModule} from "@angular/material/button";

@Component({
  selector: 'app-update-faculty',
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
  templateUrl: './update-faculty.component.html',
  styleUrl: './update-faculty.component.css'
})
export class UpdateFacultyComponent {
  facultyForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private facultyService: FacultyService,
    public dialogRef: MatDialogRef<UpdateFacultyComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { faculty: any }
  ) {
    this.facultyForm = this.fb.group({
      name: [null],
      address: [null],
      contactInfo: [null],
      university_id:[null]
    });
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  onSave(): void {
    if (this.facultyForm.valid) {
      const formValue = this.facultyForm.value;
      const faculty = {
        ...this.data.faculty,
        ...formValue

      };
      this.facultyService.updateFaculty(this.data.faculty.id, faculty).subscribe(
        () => {
          this.dialogRef.close(this.facultyForm.value);
        },
        error => {
          console.error('Error updating faculty:', error);
        }
      );
    }
  }
}
