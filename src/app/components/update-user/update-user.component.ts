import {Component, Inject} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {StaffService} from "../../services/staff.service";
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from "@angular/material/dialog";
import {UserService} from "../../services/user.service";
import {MatButton} from "@angular/material/button";
import {MatFormField, MatLabel} from "@angular/material/form-field";
import {MatInput} from "@angular/material/input";

@Component({
  selector: 'app-update-user',
  standalone: true,
  imports: [
    MatButton,
    MatDialogActions,
    MatDialogContent,
    MatDialogTitle,
    MatFormField,
    MatInput,
    MatLabel,
    ReactiveFormsModule
  ],
  templateUrl: './update-user.component.html',
  styleUrl: './update-user.component.css'
})
export class UpdateUserComponent {
  userForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    public dialogRef: MatDialogRef<UpdateUserComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { user: any }
  ) {
    this.userForm = this.fb.group({
      username: [null, [Validators.minLength(3)]],
      password: [null, [Validators.minLength(6)]],
      firstName: [null],
      lastName: [null],
      email: [null, [Validators.email]],
    });
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  onSave(): void {
    if (this.userForm.valid) {
      const formValue = this.userForm.value;
      const user = {
        ...this.data.user,
        ...formValue

      };
      this.userService.updateUser(this.data.user.id, user).subscribe(
        () => {
          this.dialogRef.close(this.userForm.value);
        },
        error => {
          console.error('Error updating user:', error);
        }
      );
    }
  }
}
