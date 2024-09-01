import {ChangeDetectorRef, Injectable} from '@angular/core';
import {environment} from "../../environments/environment.development";
import {User} from "../model/User";
import {HttpClient} from "@angular/common/http";
import { JwtHelperService } from '@auth0/angular-jwt';
import {Role} from "../model/Role";
import {BehaviorSubject} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  private readonly cookieName = 'accessToken';
  private apiUrl = environment.apiBaseUrl;

  constructor(private http: HttpClient) {
  }

  login(user: User){
    return this.http.post<any>(`${this.apiUrl}/login`, user, {observe: 'response', responseType: 'text' as 'json', withCredentials: true});
  }
  logout(){
    return this.http.post<any>(`${this.apiUrl}/logout`, {}, {withCredentials: true});
  }

}
