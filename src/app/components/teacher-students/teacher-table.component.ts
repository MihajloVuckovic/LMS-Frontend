import { Component } from '@angular/core';
import {
  MatCell, MatCellDef,
  MatColumnDef,
  MatHeaderCell, MatHeaderCellDef,
  MatHeaderRow, MatHeaderRowDef,
  MatRow, MatRowDef,
  MatTable,
  MatTableDataSource
} from "@angular/material/table";
import {Student} from "../../model/Student";
import {TeacherService} from "../../services/teacher.service";
import {MatPaginator, PageEvent} from "@angular/material/paginator";
import {FormsModule} from "@angular/forms";
import {MatFormField} from "@angular/material/form-field";
import {MatButton} from "@angular/material/button";
import {MatInput} from "@angular/material/input";
import {HttpClient, HttpClientModule} from "@angular/common/http";

@Component({
  selector: 'app-teacher-students',
  standalone: true,
  imports: [
    FormsModule,
    MatFormField,
    MatTable,
    MatPaginator,
    MatButton,
    MatInput,
    MatHeaderCell,
    MatCell,
    MatHeaderRow,
    MatRow,
    MatColumnDef,
    MatHeaderRowDef,
    MatRowDef,
    MatCellDef,
    MatHeaderCellDef
  ],
  templateUrl: './teacher-table.component.html',
  styleUrl: './teacher-table.component.css'
})
export class TeacherTableComponent {
  dataSource = new MatTableDataSource<Student, MatPaginator>();
  displayedColumns: string[] = ['name','indexNumber', 'averageGrade'];
  filters: { [key: string]: string } = {};
  pageSize = 10;
  pageIndex = 0;
  totalItems = 0;

  constructor(private teacherService: TeacherService) {}

  ngOnInit() {
    this.getStudents();
  }

  getStudents() {
    this.teacherService.findAllStudentsOnSubject(this.pageIndex, this.pageSize, 'id', 'asc', this.filters)
      .subscribe(data => {
        this.dataSource.data = data.content;
        this.totalItems = data.totalElements;
      });
  }

  onPageChange(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.getStudents();
  }
}
