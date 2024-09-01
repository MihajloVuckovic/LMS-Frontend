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
import {MatPaginator, PageEvent} from "@angular/material/paginator";
import {TeacherService} from "../../services/teacher.service";
import {FormsModule} from "@angular/forms";
import {MatFormField} from "@angular/material/form-field";
import {MatButton} from "@angular/material/button";
import {MatInput} from "@angular/material/input";
import {Teacher} from "../../model/Teacher";
import {AddGradeDialogComponent} from "../add-grade-dialog/add-grade-dialog.component";
import {MatDialog} from "@angular/material/dialog";
import {AddTeacherComponent} from "../add-teacher/add-teacher.component";
import {UpdateSubjectComponent} from "../update-subject/update-subject.component";
import {UpdateTeacherComponent} from "../update-teacher/update-teacher.component";

@Component({
  selector: 'app-teachers',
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
  templateUrl: './teachers.component.html',
  styleUrl: './teachers.component.css'
})
export class TeachersComponent {
  dataSource = new MatTableDataSource<Teacher, MatPaginator>();
  displayedColumns: string[] = ['name','title','employeeId','actions'];
  filters: { [key: string]: string } = {};
  pageSize = 10;
  pageIndex = 0;
  totalItems = 0;

  constructor(private teacherService: TeacherService, private dialog: MatDialog) {}

  ngOnInit() {
    this.getTeachers();
  }

  getTeachers() {
    this.teacherService.getAllTeachers(this.pageIndex, this.pageSize, 'id', 'asc', this.filters)
      .subscribe(data => {
        this.dataSource.data = data.content;
        this.totalItems = data.totalElements;
      });
  }

  onPageChange(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.getTeachers();
  }
  openAddTeacherDialog(): void {
    const dialogRef = this.dialog.open(AddTeacherComponent, {
      width: '250px',
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.getTeachers();
        console.log('Teacher added:', result);
      }
    });
  }
  openUpdateTeacherDialog(teacher: Teacher): void {
    const dialogRef = this.dialog.open(UpdateTeacherComponent, {
      width: '250px',
      data: { teacher }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.getTeachers();
        console.log('Teacher updated:', result);
      }
    });
  }
}
