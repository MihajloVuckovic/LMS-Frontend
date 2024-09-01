import {ChangeDetectorRef, Component} from '@angular/core';
import {Router, RouterLink, RouterModule} from "@angular/router";
import {MatToolbar, MatToolbarModule} from "@angular/material/toolbar";
import {MatAnchor, MatButtonModule} from "@angular/material/button";
import {MatMenuModule} from "@angular/material/menu";
import {MatIconModule} from "@angular/material/icon";
import {LoginService} from "../../services/login.service";
import {CommonModule} from "@angular/common";
import {Subscription} from "rxjs";
import {Role} from "../../model/Role";
import {JwtServiceService} from "../../services/jwt-service.service";

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    RouterModule,
    CommonModule
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {


  get checkLoginStatus(): boolean {
    return localStorage.getItem('isLoggedIn') === 'true';
  }

  get isStudent(): boolean {
    return localStorage.getItem('role') === 'ROLE_STUDENT';
  }

  get isTeacher(): boolean {
    return localStorage.getItem('role') === 'ROLE_TEACHER';
  }

  get isAdmin(): boolean {
    return localStorage.getItem('role') === 'ROLE_ADMIN';
  }

  get isStaff(): boolean {
    return localStorage.getItem('role') === 'ROLE_STAFF';
  }

  get isRegistered(): boolean{
    return localStorage.getItem('role') === 'ROLE_REGISTERED';
  }

}
