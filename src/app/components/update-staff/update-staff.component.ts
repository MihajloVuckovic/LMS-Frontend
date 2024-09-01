import {Component, Inject} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {StaffService} from "../../services/staff.service";
import {MAT_DIALOG_DATA, MatDialogModule, MatDialogRef} from "@angular/material/dialog";
import {AddGradeDialogComponent} from "../add-grade-dialog/add-grade-dialog.component";
import {Role} from "../../model/Role";
import {CommonModule} from "@angular/common";
import {MatFormFieldModule} from "@angular/material/form-field";
import {MatInputModule} from "@angular/material/input";
import {MatSelectModule} from "@angular/material/select";
import {MatButtonModule} from "@angular/material/button";

@Component({
  selector: 'app-update-staff',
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
  templateUrl: './update-staff.component.html',
  styleUrl: './update-staff.component.css'
})
export class UpdateStaffComponent {
  staffForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private staffService: StaffService,
    public dialogRef: MatDialogRef<UpdateStaffComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { staff: any }
  ) {
    this.staffForm = this.fb.group({
      username: [null, [Validators.minLength(3)]],
      password: [null, [Validators.minLength(6)]],
      firstName: [null],
      lastName: [null],
      email: [null, [Validators.email]],
      position:[null],
      employeeId:[null]
    });
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  onSave(): void {
    if (this.staffForm.valid) {
      const formValue = this.staffForm.value;
      const staff = {
        ...this.data.staff,
        ...formValue

      };
      this.staffService.updateStaff(this.data.staff.id, staff).subscribe(
        () => {
          this.dialogRef.close(this.staffForm.value);
        },
        error => {
          console.error('Error updating staff member:', error);
        }
      );
    }
  }
}
