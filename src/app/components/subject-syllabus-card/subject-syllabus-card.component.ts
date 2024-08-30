import { Component } from '@angular/core';
import {Course} from "../../model/Course";
import {CourseService} from "../../services/course.service";
import {MatPaginator, PageEvent} from "@angular/material/paginator";
import {Subject} from "../../model/Subject";
import {SubjectService} from "../../services/subject.service";
import {MatCard, MatCardContent, MatCardHeader, MatCardTitle} from "@angular/material/card";
import {NgForOf} from "@angular/common";

@Component({
  selector: 'app-subject-syllabus-card',
  standalone: true,
  imports: [
    MatCard,
    MatCardContent,
    MatCardHeader,
    MatCardTitle,
    MatPaginator,
    NgForOf
  ],
  templateUrl: './subject-syllabus-card.component.html',
  styleUrl: './subject-syllabus-card.component.css'
})
export class SubjectSyllabusCardComponent {
  dataSource:Subject[] = [];
  filters: { [key: string]: string } = {};
  pageSize = 10;
  pageIndex = 0;
  totalItems = 0;

  constructor(private subjectService: SubjectService) {}

  ngOnInit() {
    this.getSubjects();
  }

  getSubjects() {
    this.subjectService.getAllSubjects(this.pageIndex, this.pageSize, 'id', 'asc', this.filters)
      .subscribe(data => {
        this.dataSource=data.content;
        this.totalItems=data.totalElements;
      });
  }

  onPageChange(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.getSubjects();
  }
}
