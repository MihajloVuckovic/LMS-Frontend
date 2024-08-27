import { Injectable } from '@angular/core';
import {environment} from "../../environments/environment.development";
import {HttpClient, HttpParams} from "@angular/common/http";
import {Subject} from "../model/Subject";
import {Student} from "../model/Student";

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private apiUrl = environment.apiBaseUrl;
  constructor(private http: HttpClient) { }
  getAllStudents(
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
    return this.http.get<Student[]>(`${this.apiUrl}/student`, { params });
  }
  getOneStudent(id:number){
    return this.http.get<Student>(`${this.apiUrl}/student/${id}`);
  }

  addStudent(student: Student){
    return this.http.post<Student>(`${this.apiUrl}/student`,student)
  }
  updateStudent(id:number, student: Student){
    return this.http.put<Student>(`${this.apiUrl}/student/${id}`,student);
  }
  removeStudent(id:number){
    return this.http.delete<Student>(`${this.apiUrl}/student/${id}`);
  }
  findAllSubjects(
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
    return this.http.get<Subject[]>(`${this.apiUrl}/student/subjects`, { params });
  }
}
