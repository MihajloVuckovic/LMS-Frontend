import { Component } from '@angular/core';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell, MatHeaderCellDef,
  MatHeaderRow, MatHeaderRowDef, MatRow, MatRowDef,
  MatTable,
  MatTableDataSource
} from "@angular/material/table";
import {Subject} from "../../model/Subject";
import {StudentService} from "../../services/student.service";
import {MatPaginator, PageEvent} from "@angular/material/paginator";
import {MatFormField} from "@angular/material/form-field";
import {FormsModule} from "@angular/forms";
import {MatInput} from "@angular/material/input";
import {MatButton} from "@angular/material/button";

@Component({
  selector: 'app-student-subjects',
  standalone: true,
  imports: [
    MatFormField,
    FormsModule,
    MatTable,
    MatColumnDef,
    MatHeaderCell,
    MatCellDef,
    MatCell,
    MatHeaderRow,
    MatRow,
    MatRowDef,
    MatHeaderRowDef,
    MatPaginator,
    MatInput,
    MatButton,
    MatHeaderCellDef
  ],
  templateUrl: './student-table.component.html',
  styleUrl: './student-table.component.css'
})
export class StudentTableComponent {
  dataSource = new MatTableDataSource<Subject>();
  displayedColumns: string[] = ['subject', 'syllabus', 'ectsPoints', 'teacher'];
  filters: { [key: string]: string } = {};
  pageSize = 10;
  pageIndex = 0;
  totalItems = 0;

  constructor(private studentService: StudentService) {}

  ngOnInit() {
    this.getSubjects();
  }

  getSubjects() {
    this.studentService.findAllSubjects(this.pageIndex, this.pageSize, 'id', 'asc', this.filters)
      .subscribe(data => {
        this.dataSource.data = data.content;
        this.totalItems = data.totalElements;
      });
  }

  onPageChange(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.getSubjects();
  }
}
