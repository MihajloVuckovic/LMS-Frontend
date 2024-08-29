import { Injectable } from '@angular/core';
import {HttpClient, HttpParams} from "@angular/common/http";
import {environment} from "../../environments/environment.development";
import {Subject} from "../model/Subject";
import {Page} from "../model/Page";

@Injectable({
  providedIn: 'root'
})
export class SubjectService {

  private apiUrl = environment.apiBaseUrl;
  constructor(private http: HttpClient) { }
  getAllSubjects(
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
    return this.http.get<Page<Subject>>(`${this.apiUrl}/subject`, { params, withCredentials: true });
  }
  getOneSubject(id:number){
    return this.http.get<Subject>(`${this.apiUrl}/subject/${id}`,{withCredentials: true});
  }

  addSubject(subject: Subject){
    return this.http.post<Subject>(`${this.apiUrl}/subject`,{subject}, {withCredentials: true})
  }
  updateSubject(id:number, subject: Subject){
    return this.http.put<Subject>(`${this.apiUrl}/subject/${id}`,{subject}, {withCredentials: true});
  }
  removeSubject(id:number){
    return this.http.delete<Subject>(`${this.apiUrl}/subject/${id}`, {withCredentials: true});
  }
}
