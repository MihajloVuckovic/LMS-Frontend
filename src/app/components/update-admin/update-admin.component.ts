import {Component, Inject} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {AdminService} from "../../services/admin.service";
import {MAT_DIALOG_DATA, MatDialogModule, MatDialogRef} from "@angular/material/dialog";
import {AddGradeDialogComponent} from "../add-grade-dialog/add-grade-dialog.component";
import {Role} from "../../model/Role";
import {CommonModule} from "@angular/common";
import {MatFormFieldModule} from "@angular/material/form-field";
import {MatInputModule} from "@angular/material/input";
import {MatSelectModule} from "@angular/material/select";
import {MatButtonModule} from "@angular/material/button";

@Component({
  selector: 'app-update-admin',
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
  templateUrl: './update-admin.component.html',
  styleUrl: './update-admin.component.css'
})
export class UpdateAdminComponent {
  adminForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private adminService: AdminService,
    public dialogRef: MatDialogRef<UpdateAdminComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { admin: any }
  ) {
    this.adminForm = this.fb.group({
      username: [null, [Validators.minLength(3)]],
      password: [null, [Validators.minLength(6)]],
      firstName: [null],
      lastName: [null],
      email: [null, [Validators.email]],
      employeeId:[null]
    });
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  onSave(): void {
    if (this.adminForm.valid) {
      const formValue = this.adminForm.value;
      const admin = {
        ...this.data.admin,
        ...formValue

      };
      this.adminService.updateAdmin(this.data.admin.id,admin).subscribe(
        () => {
          this.dialogRef.close(this.adminForm.value);
        },
        error => {
          console.error('Error updating admin:', error);
        }
      );
    }
  }
}
