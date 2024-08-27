import { Injectable } from '@angular/core';
import {environment} from "../../environments/environment.development";
import {HttpClient, HttpParams} from "@angular/common/http";
import {University} from "../model/University";

@Injectable({
  providedIn: 'root'
})
export class UniversityService {

  private apiUrl = environment.apiBaseUrl;
  constructor(private http: HttpClient) { }

  getAllUniversities(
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
      return this.http.get<University[]>(`${this.apiUrl}/university`, {params});
  }
  getOneUniversity(id:number){
    return this.http.get<University>(`${this.apiUrl}/university/${id}`);
  }

  addUniversity(university: University){
    return this.http.post<University>(`${this.apiUrl}/university`,university)
  }
  updateUniversity(id:number, university: University){
    return this.http.put<University>(`${this.apiUrl}/university/${id}`,university);
  }
  removeUniversity(id:number){
    return this.http.delete<University>(`${this.apiUrl}/university/${id}`);
  }
}
