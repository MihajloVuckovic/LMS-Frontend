import { Component } from '@angular/core';
import {Course} from "../../model/Course";
import {CourseService} from "../../services/course.service";
import {MatPaginator, PageEvent} from "@angular/material/paginator";
import {Notification} from "../../model/Notification";
import {NotificationService} from "../../services/notification.service";
import {MatCard, MatCardContent, MatCardHeader, MatCardTitle} from "@angular/material/card";
import {NgForOf} from "@angular/common";

@Component({
  selector: 'app-notification-cards',
  standalone: true,
  imports: [
    MatCard,
    MatCardContent,
    MatCardHeader,
    MatCardTitle,
    MatPaginator,
    NgForOf
  ],
  templateUrl: './notification-cards.component.html',
  styleUrl: './notification-cards.component.css'
})
export class NotificationCardsComponent {
  dataSource:Notification[] = [];
  filters: { [key: string]: string } = {};
  pageSize = 10;
  pageIndex = 0;
  totalItems = 0;

  constructor(private notificationService: NotificationService) {}

  ngOnInit() {
    this.getNotifications();
  }

  getNotifications() {
    this.notificationService.getAllNotifications(this.pageIndex, this.pageSize, 'id', 'asc', this.filters)
      .subscribe(data => {
        this.dataSource=data.content;
        this.totalItems=data.totalElements;
      });
  }

  onPageChange(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.getNotifications();
  }
}
