import { Injectable } from '@angular/core';
import {environment} from "../../environments/environment.development";
import {HttpClient, HttpParams} from "@angular/common/http";
import {Enrollment} from "../model/Enrollment";
import {Page} from "../model/Page";

@Injectable({
  providedIn: 'root'
})
export class EnrollmentService {

  private apiUrl = environment.apiBaseUrl;
  constructor(private http: HttpClient) { }
  getAllEnrollments(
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
    return this.http.get<Page<Enrollment>>(`${this.apiUrl}/enrollment`, { params, withCredentials: true });
  }
  getOneEnrollment(id:number){
    return this.http.get<Enrollment>(`${this.apiUrl}/enrollment/${id}`,{withCredentials: true});
  }

  addEnrollment(enrollment: Enrollment){
    return this.http.post<Enrollment>(`${this.apiUrl}/enrollment`,{enrollment}, {withCredentials: true})
  }
  updateEnrollment(id:number, enrollment: Enrollment){
    return this.http.put<Enrollment>(`${this.apiUrl}/enrollment/${id}`,{enrollment}, {withCredentials: true});
  }
  removeEnrollment(id:number){
    return this.http.delete<Enrollment>(`${this.apiUrl}/enrollment/${id}`,{withCredentials: true});
  }
}
