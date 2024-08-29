import { Injectable } from '@angular/core';
import {environment} from "../../environments/environment.development";
import {HttpClient, HttpParams} from "@angular/common/http";
import {Teacher} from "../model/Teacher";
import {Student} from "../model/Student";
import {Page} from "../model/Page";

@Injectable({
  providedIn: 'root'
})
export class TeacherService {

  private apiUrl = environment.apiBaseUrl;
  constructor(private http: HttpClient) { }

  getAllTeachers(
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
      return this.http.get<Page<Teacher>>(`${this.apiUrl}/teacher`, { params, withCredentials: true });
  }
  getOneTeacher(id:number){
    return this.http.get<Teacher>(`${this.apiUrl}/teacher/${id}`, {withCredentials: true});
  }

  addTeacher(teacher: Teacher){
    return this.http.post<Teacher>(`${this.apiUrl}/teacher`,{teacher}, {withCredentials: true})
  }
  updateTeacher(id:number, teacher: Teacher){
    return this.http.put<Teacher>(`${this.apiUrl}/teacher/${id}`,{teacher}, {withCredentials: true});
  }
  removeTeacher(id:number){
    return this.http.delete<Teacher>(`${this.apiUrl}/teacher/${id}`, {withCredentials: true});
  }
  findAllStudentsOnSubject(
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
    return this.http.get<Page<Student>>(`${this.apiUrl}/teacher/students`, { params , withCredentials: true});
  }
}
