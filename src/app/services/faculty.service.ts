import { Injectable } from '@angular/core';
import {environment} from "../../environments/environment.development";
import {HttpClient, HttpParams} from "@angular/common/http";
import {Faculty} from "../model/Faculty";
import {Page} from "../model/Page";

@Injectable({
  providedIn: 'root'
})
export class FacultyService {

  private apiUrl = environment.apiBaseUrl;
  constructor(private http: HttpClient) { }
  getAllFaculties(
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
    return this.http.get<Page<Faculty>>(`${this.apiUrl}/faculty`, { params, withCredentials: true });
  }
  getOneFaculty(id:number){
    return this.http.get<Faculty>(`${this.apiUrl}/faculty/${id}`,{withCredentials: true});
  }

  addFaculty(faculty: Faculty){
    return this.http.post<Faculty>(`${this.apiUrl}/faculty`,{faculty}, {withCredentials: true})
  }
  updateFaculty(id:number, faculty: Faculty){
    return this.http.put<Faculty>(`${this.apiUrl}/faculty/${id}`,{faculty}, {withCredentials: true});
  }
  removeFaculty(id:number){
    return this.http.delete<Faculty>(`${this.apiUrl}/faculty/${id}`,{withCredentials: true});
  }
}
