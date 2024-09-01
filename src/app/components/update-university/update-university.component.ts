import {Component, Inject} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {UniversityService} from "../../services/university.service";
import {MAT_DIALOG_DATA, MatDialogModule, MatDialogRef} from "@angular/material/dialog";
import {CommonModule} from "@angular/common";
import {MatFormFieldModule} from "@angular/material/form-field";
import {MatInputModule} from "@angular/material/input";
import {MatSelectModule} from "@angular/material/select";
import {MatButtonModule} from "@angular/material/button";

@Component({
  selector: 'app-update-university',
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
  templateUrl: './update-university.component.html',
  styleUrl: './update-university.component.css'
})
export class UpdateUniversityComponent {
  universityForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private universityService: UniversityService,
    public dialogRef: MatDialogRef<UpdateUniversityComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { university: any }
  ) {
    this.universityForm = this.fb.group({
      name: [null],
      address: [null],
      contactInfo: [null],
    });
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  onSave(): void {
    if (this.universityForm.valid) {
      const formValue = this.universityForm.value;
      const university = {
        ...this.data.university,
        ...formValue
      };
      this.universityService.updateUniversity(this.data.university.id, university).subscribe(
        () => {
          this.dialogRef.close(this.universityForm.value);
        },
        error => {
          console.error('Error updating university:', error);
        }
      );
    }
  }
}
