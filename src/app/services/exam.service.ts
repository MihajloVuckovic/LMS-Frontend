import { Injectable } from '@angular/core';
import {environment} from "../../environments/environment.development";
import {HttpClient, HttpParams} from "@angular/common/http";
import {Exam} from "../model/Exam";
import {Page} from "../model/Page";

@Injectable({
  providedIn: 'root'
})
export class ExamService {

  private apiUrl = environment.apiBaseUrl;
  constructor(private http: HttpClient) { }
  getAllExams(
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
    return this.http.get<Page<Exam>>(`${this.apiUrl}/exam`, { params, withCredentials: true });
  }
  getOneExam(id:number){
    return this.http.get<Exam>(`${this.apiUrl}/exam/${id}`,{withCredentials: true});
  }

  addExam(exam: Exam){
    return this.http.post<Exam>(`${this.apiUrl}/exam`,exam,{withCredentials: true})
  }
  updateExam(id:number, exam: Exam){
    return this.http.put<Exam>(`${this.apiUrl}/exam/${id}`,exam, {withCredentials: true});
  }
  removeExam(id:number){
    return this.http.delete<Exam>(`${this.apiUrl}/exam/${id}`,{withCredentials: true});
  }
  getAllExamsGrade(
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
    return this.http.get<Page<Exam>>(`${this.apiUrl}/exam/grade`, { params, withCredentials: true });
  }
}
