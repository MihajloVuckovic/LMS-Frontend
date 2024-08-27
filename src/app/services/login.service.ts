import { Injectable } from '@angular/core';
import {environment} from "../../environments/environment.development";
import {User} from "../model/User";
import {HttpClient} from "@angular/common/http";

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  private apiUrl = environment.apiBaseUrl;
  constructor(private http: HttpClient) { }

  login(user: User){
    return this.http.post<any>(`${this.apiUrl}/login`, user, {observe: 'response'});
  }
  logout(){
    return this.http.post<any>(`${this.apiUrl}/logout`, {});
  }
}
