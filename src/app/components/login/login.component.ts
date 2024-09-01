import { Component } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {LoginService} from "../../services/login.service";
import {Router} from "@angular/router";
import {MatCard, MatCardContent, MatCardHeader, MatCardModule} from "@angular/material/card";
import {MatFormField, MatFormFieldModule} from "@angular/material/form-field";
import {MatProgressSpinner, MatProgressSpinnerModule} from "@angular/material/progress-spinner";
import {MatButton, MatButtonModule} from "@angular/material/button";
import {MatInput, MatInputModule} from "@angular/material/input";
import {NgIf} from "@angular/common";
import {Role} from "../../model/Role";
import {JwtServiceService} from "../../services/jwt-service.service";

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatCardModule, // Correct module for mat-card components
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    NgIf
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  loginForm: FormGroup;
  errorMessage: string | null = null;

  constructor(
    private fb: FormBuilder,
    private loginService: LoginService,
    private router: Router,
    private jwtService: JwtServiceService
  ) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.loginForm.invalid) return;

    this.errorMessage = null;

    this.loginService.login(this.loginForm.value).subscribe({
      next: (response) => {
        const token = response.body;
        const role = this.jwtService.getRolesFromToken(token);
        localStorage.setItem('role', role);
        const user_id = this.jwtService.getUserIdFromToken(token);
        localStorage.setItem('user_id', user_id);
        const isLoggedIn = 'true';
        localStorage.setItem('isLoggedIn', isLoggedIn);
        console.log('Login successful:', response);
        console.log("User roles: ", role);
        this.router.navigate(['universities']);
      },
      error: (error) => {
        console.error('Login error:', error);
        this.errorMessage = 'Login failed. Please try again.';
      },
    });
  }
}
