import { Injectable } from '@angular/core';
import {environment} from "../../environments/environment.development";
import {HttpClient, HttpParams} from "@angular/common/http";
import {Notification} from "../model/Notification";

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  private apiUrl = environment.apiBaseUrl;
  constructor(private http: HttpClient) { }
  getAllNotifications(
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
    return this.http.get<Notification[]>(`${this.apiUrl}/notification`, { params });
  }
  getOneNotification(id:number){
    return this.http.get<Notification>(`${this.apiUrl}/notification/${id}`);
  }

  addNotification(notification: Notification){
    return this.http.post<Notification>(`${this.apiUrl}/notification`,notification)
  }
  updateNotification(id:number, notification: Notification){
    return this.http.put<Notification>(`${this.apiUrl}/notification/${id}`,notification);
  }
  removeNotification(id:number){
    return this.http.delete<Notification>(`${this.apiUrl}/notification/${id}`);
  }
}
