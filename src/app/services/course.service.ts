import { Injectable } from '@angular/core';
import {environment} from "../../environments/environment.development";
import {HttpClient, HttpParams} from "@angular/common/http";
import {Course} from "../model/Course";
import {Page} from "../model/Page";

@Injectable({
  providedIn: 'root'
})
export class CourseService {

  private apiUrl = environment.apiBaseUrl;
  constructor(private http: HttpClient) { }
  getAllCourses(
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
    return this.http.get<Page<Course>>(`${this.apiUrl}/course`, { params, withCredentials: true });
  }
  getOneCourse(id:number){
    return this.http.get<Course>(`${this.apiUrl}/course/${id}`,{withCredentials: true});
  }

  addCourse(course: Course){
    return this.http.post<Course>(`${this.apiUrl}/course`,{course},{withCredentials: true})
  }
  updateCourse(id:number, course: Course){
    return this.http.put<Course>(`${this.apiUrl}/course/${id}`,{course}, {withCredentials: true});
  }
  removeCourse(id:number){
    return this.http.delete<Course>(`${this.apiUrl}/course/${id}`,{withCredentials: true});
  }
}
