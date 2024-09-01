import { Component } from '@angular/core';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from "@angular/forms";
import {StudentService} from "../../services/student.service";
import {MatDialogActions, MatDialogContent, MatDialogRef, MatDialogTitle} from "@angular/material/dialog";
import {Role} from "../../model/Role";
import {UniversityService} from "../../services/university.service";
import {MatButton} from "@angular/material/button";
import {MatFormField, MatLabel} from "@angular/material/form-field";
import {MatInput} from "@angular/material/input";

@Component({
  selector: 'app-add-university',
  standalone: true,
  imports: [
    FormsModule,
    MatButton,
    MatDialogActions,
    MatDialogContent,
    MatDialogTitle,
    MatFormField,
    MatInput,
    MatLabel,
    ReactiveFormsModule
  ],
  templateUrl: './add-university.component.html',
  styleUrl: './add-university.component.css'
})
export class AddUniversityComponent {
  universityForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private universityService: UniversityService,
    public dialogRef: MatDialogRef<AddUniversityComponent>,
  ) {
    this.universityForm = this.fb.group({
      name: ['', [Validators.required]],
      address: ['', [Validators.required]],
      contactInfo: ['', Validators.required],
    });
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  onSave(): void {
    if (this.universityForm.valid) {
      const formValue = this.universityForm.value;
      const university = {
        ...formValue,
      };
      this.universityService.addUniversity(university).subscribe(
        () => {
          this.dialogRef.close(this.universityForm.value);
        },
        error => {
          console.error('Error creating university:', error);
        }
      );
    }
  }
}
