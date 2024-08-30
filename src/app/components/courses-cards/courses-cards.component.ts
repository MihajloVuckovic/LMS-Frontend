import { Component } from '@angular/core';
import {Faculty} from "../../model/Faculty";
import {FacultyService} from "../../services/faculty.service";
import {MatPaginator, PageEvent} from "@angular/material/paginator";
import {Course} from "../../model/Course";
import {CourseService} from "../../services/course.service";
import {MatCard, MatCardContent, MatCardHeader, MatCardTitle} from "@angular/material/card";
import {NgForOf} from "@angular/common";

@Component({
  selector: 'app-courses-cards',
  standalone: true,
  imports: [
    MatCard,
    MatCardContent,
    MatCardHeader,
    MatCardTitle,
    MatPaginator,
    NgForOf
  ],
  templateUrl: './courses-cards.component.html',
  styleUrl: './courses-cards.component.css'
})
export class CoursesCardsComponent {
  dataSource:Course[] = [];
  filters: { [key: string]: string } = {};
  pageSize = 10;
  pageIndex = 0;
  totalItems = 0;

  constructor(private courseService: CourseService) {}

  ngOnInit() {
    this.getCourses();
  }

  getCourses() {
    this.courseService.getAllCourses(this.pageIndex, this.pageSize, 'id', 'asc', this.filters)
      .subscribe(data => {
        this.dataSource=data.content;
        this.totalItems=data.totalElements;
      });
  }

  onPageChange(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.getCourses();
  }
}
