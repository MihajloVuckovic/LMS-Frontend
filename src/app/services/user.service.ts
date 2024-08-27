import { Injectable } from '@angular/core';
import {HttpClient, HttpParams} from "@angular/common/http";
import {environment} from "../../environments/environment.development";
import {User} from "../model/User";

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private apiUrl = environment.apiBaseUrl;
  constructor(private http: HttpClient) { }

  getAllUsers(
    page: number = 0,
    size: number = 10,
    sortBy: string = 'id',
    sortDir: string = 'asc',
    filters: { [key: string]: string } = {}
    ){
      let params = new HttpParams()
        .set('page', page.toString())
        .set('size', size.toString())
        .set('sortBy', sortBy)
        .set('sortDir', sortDir);

      Object.keys(filters).forEach(key => {
        if (filters[key]) {
          params = params.set(key, filters[key]);
        }
      });
      return this.http.get<User[]>(`${this.apiUrl}/user`, {params});
  }
  getOneUser(id:number){
    return this.http.get<User>(`${this.apiUrl}/user/${id}`);
  }

  addUser(user: User){
    return this.http.post<User>(`${this.apiUrl}/user`,user)
  }
  updateUser(id:number, user: User){
    return this.http.put<User>(`${this.apiUrl}/user/${id}`,user);
  }
  removeUser(id:number){
    return this.http.delete<User>(`${this.apiUrl}/user/${id}`);
  }
  exportPdf(){
    return this.http.get<any>(`${this.apiUrl}/user/export/pdf`);
  }
  exportMail(){
    return this.http.get<any>(`${this.apiUrl}/user/export/email`);
  }
}
