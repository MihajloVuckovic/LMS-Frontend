import { Injectable } from '@angular/core';
import {environment} from "../../environments/environment.development";
import {HttpClient, HttpParams} from "@angular/common/http";
import {Staff} from "../model/Staff";
import {Page} from "../model/Page";

@Injectable({
  providedIn: 'root'
})
export class StaffService {

  private apiUrl = environment.apiBaseUrl;
  constructor(private http: HttpClient) { }
  getAllStaff(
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
    return this.http.get<Page<Staff>>(`${this.apiUrl}/staff`, { params, withCredentials: true });
  }
  getOneStaff(id:number){
    return this.http.get<Staff>(`${this.apiUrl}/staff/${id}`,{withCredentials: true});
  }

  addStaff(staff: Staff){
    return this.http.post<Staff>(`${this.apiUrl}/staff`,{staff}, {withCredentials: true})
  }
  updateStaff(id:number, staff: Staff){
    return this.http.put<Staff>(`${this.apiUrl}/staff/${id}`,{staff}, {withCredentials: true});
  }
  removeStaff(id:number){
    return this.http.delete<Staff>(`${this.apiUrl}/staff/${id}`,{withCredentials: true});
  }
}
