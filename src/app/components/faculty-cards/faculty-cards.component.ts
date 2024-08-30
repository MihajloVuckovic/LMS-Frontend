import { Component } from '@angular/core';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderRow, MatHeaderRowDef, MatRow, MatRowDef, MatTable,
  MatTableDataSource
} from "@angular/material/table";
import {Faculty} from "../../model/Faculty";
import {MatCard, MatCardContent, MatCardHeader, MatCardModule} from "@angular/material/card";
import {StudentService} from "../../services/student.service";
import {MatPaginator, PageEvent} from "@angular/material/paginator";
import {FacultyService} from "../../services/faculty.service";
import {MatButton} from "@angular/material/button";
import {MatFormField} from "@angular/material/form-field";
import {MatInput} from "@angular/material/input";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {Page} from "../../model/Page";
import {NgForOf} from "@angular/common";

@Component({
  selector: 'app-faculty-cards',
  standalone: true,
  imports: [
    MatButton,
    MatCell,
    MatCellDef,
    MatColumnDef,
    MatFormField,
    MatHeaderCell,
    MatHeaderRow,
    MatHeaderRowDef,
    MatInput,
    MatPaginator,
    MatRow,
    MatRowDef,
    MatTable,
    ReactiveFormsModule,
    FormsModule,
    MatCard,
    MatCardHeader,
    MatCardContent,
    MatCardModule,
    NgForOf
  ],
  templateUrl: './faculty-cards.component.html',
  styleUrl: './faculty-cards.component.css'
})
export class FacultyCardsComponent {
  dataSource:Faculty[] = [];
  filters: { [key: string]: string } = {};
  pageSize = 10;
  pageIndex = 0;
  totalItems = 0;

  constructor(private facultyService: FacultyService) {}

  ngOnInit() {
    this.getFaculties();
  }

  getFaculties() {
    this.facultyService.getAllFaculties(this.pageIndex, this.pageSize, 'id', 'asc', this.filters)
      .subscribe(data => {
        this.dataSource=data.content;
        this.totalItems=data.totalElements;
      });
  }

  onPageChange(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.getFaculties();
  }
}
