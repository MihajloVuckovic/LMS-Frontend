import { Component } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {TeacherService} from "../../services/teacher.service";
import {MatDialogActions, MatDialogContent, MatDialogRef, MatDialogTitle} from "@angular/material/dialog";
import {AddGradeDialogComponent} from "../add-grade-dialog/add-grade-dialog.component";
import {Role} from "../../model/Role";
import {StaffService} from "../../services/staff.service";
import {MatFormField, MatLabel} from "@angular/material/form-field";
import {MatInput} from "@angular/material/input";
import {MatButton} from "@angular/material/button";

@Component({
  selector: 'app-add-staff',
  standalone: true,
  imports: [
    MatFormField,
    MatInput,
    MatLabel,
    ReactiveFormsModule,
    MatButton,
    MatDialogActions,
    MatDialogContent,
    MatDialogTitle
  ],
  templateUrl: './add-staff.component.html',
  styleUrl: './add-staff.component.css'
})
export class AddStaffComponent {
  staffForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private staffService: StaffService,
    public dialogRef: MatDialogRef<AddGradeDialogComponent>,
  ) {
    this.staffForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      position:['', [Validators.required]],
      employeeId:['', Validators.required]
    });
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  onSave(): void {
    if (this.staffForm.valid) {
      const formValue = this.staffForm.value;
      const staff = {
        ...formValue,
        role: Role.ROLE_STAFF
      };
      this.staffService.addStaff(staff).subscribe(
        () => {
          this.dialogRef.close(this.staffForm.value);
        },
        error => {
          console.error('Error creating staff member:', error);
        }
      );
    }
  }
}
