import { Component } from '@angular/core';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell, MatHeaderCellDef,
  MatHeaderRow, MatHeaderRowDef, MatRow, MatRowDef, MatTable,
  MatTableDataSource
} from "@angular/material/table";
import {Student} from "../../model/Student";
import {MatPaginator, PageEvent} from "@angular/material/paginator";
import {TeacherService} from "../../services/teacher.service";
import {Enrollment} from "../../model/Enrollment";
import {EnrollmentService} from "../../services/enrollment.service";
import {MatButton} from "@angular/material/button";
import {MatFormField} from "@angular/material/form-field";
import {MatInput} from "@angular/material/input";
import {ReactiveFormsModule} from "@angular/forms";

@Component({
  selector: 'app-enrollments-table',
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
    MatHeaderCellDef
  ],
  templateUrl: './enrollments-table.component.html',
  styleUrl: './enrollments-table.component.css'
})
export class EnrollmentsTableComponent {
  dataSource = new MatTableDataSource<Enrollment, MatPaginator>();
  displayedColumns: string[] = ['course','year'];
  filters: { [key: string]: string } = {};
  pageSize = 10;
  pageIndex = 0;
  totalItems = 0;

  constructor(private enrollmentService: EnrollmentService) {}

  ngOnInit() {
    this.getEnrollments();
  }

  getEnrollments() {
    this.enrollmentService.getAllEnrollments(this.pageIndex, this.pageSize, 'id', 'asc', this.filters)
      .subscribe(data => {
        this.dataSource.data = data.content;
        this.totalItems = data.totalElements;
      });
  }

  onPageChange(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.getEnrollments();
  }
}
