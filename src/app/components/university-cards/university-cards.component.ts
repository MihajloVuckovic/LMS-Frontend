import { Component } from '@angular/core';
import {Faculty} from "../../model/Faculty";
import {FacultyService} from "../../services/faculty.service";
import {MatPaginator, PageEvent} from "@angular/material/paginator";
import {University} from "../../model/University";
import {UniversityService} from "../../services/university.service";
import {MatCard, MatCardContent, MatCardHeader, MatCardTitle} from "@angular/material/card";
import {NgForOf} from "@angular/common";

@Component({
  selector: 'app-university-cards',
  standalone: true,
  imports: [
    MatCard,
    MatCardContent,
    MatCardHeader,
    MatCardTitle,
    MatPaginator,
    NgForOf
  ],
  templateUrl: './university-cards.component.html',
  styleUrl: './university-cards.component.css'
})
export class UniversityCardsComponent {
  dataSource:University[] = [];
  filters: { [key: string]: string } = {};
  pageSize = 10;
  pageIndex = 0;
  totalItems = 0;

  constructor(private universityService: UniversityService) {}

  ngOnInit() {
    this.getUniversities();
  }

  getUniversities() {
    this.universityService.getAllUniversities(this.pageIndex, this.pageSize, 'id', 'asc', this.filters)
      .subscribe(data => {
        this.dataSource=data.content;
        this.totalItems=data.totalElements;
      });
  }

  onPageChange(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.getUniversities();
  }
}
