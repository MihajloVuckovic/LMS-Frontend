import {ChangeDetectorRef, Component} from '@angular/core';
import {LoginService} from "../../services/login.service";
import {Router} from "@angular/router";
import {MatCard, MatCardContent} from "@angular/material/card";
import {HeaderComponent} from "../header/header.component";

@Component({
  selector: 'app-logout',
  standalone: true,
  imports: [
    MatCard,
    MatCardContent
  ],
  templateUrl: './logout.component.html',
  styleUrl: './logout.component.css'
})
export class LogoutComponent {
  constructor(private loginService: LoginService, private router: Router) {}

  ngOnInit(): void {
    this.logout();
  }

  logout(): void {
    this.loginService.logout().subscribe(
      () => {
        localStorage.removeItem('role');
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('user_id')
        console.log('Logout successful');
        this.router.navigate(['/login']);
      },
      (error: any) => {
        console.error('Logout error', error);
      }
    );
  }
}
