import { Injectable } from '@angular/core';
import {environment} from "../../environments/environment.development";
import {HttpClient, HttpParams} from "@angular/common/http";
import {Admin} from "../model/Admin";
import {Page} from "../model/Page";

@Injectable({
  providedIn: 'root'
})
export class AdminService {

  private apiUrl = environment.apiBaseUrl;
  constructor(private http: HttpClient) { }
  getAllAdmins(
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
    return this.http.get<Page<Admin>>(`${this.apiUrl}/admin`, { params, withCredentials: true });
  }
  getOneAdmin(id:number){
    return this.http.get<Admin>(`${this.apiUrl}/admin/${id}`,{withCredentials: true});
  }

  addAdmin(admin: Admin){
    return this.http.post<Admin>(`${this.apiUrl}/admin`,{admin},{withCredentials: true})
  }
  updateAdmin(id:number, admin: Admin){
    return this.http.put<Admin>(`${this.apiUrl}/admin/${id}`,{admin}, {withCredentials: true});
  }
  removeAdmin(id:number){
    return this.http.delete<Admin>(`${this.apiUrl}/admin/${id}`,{withCredentials: true});
  }
}
