import { Component } from '@angular/core';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell, MatHeaderCellDef,
  MatHeaderRow, MatHeaderRowDef, MatRow, MatRowDef, MatTable,
  MatTableDataSource
} from "@angular/material/table";
import {Teacher} from "../../model/Teacher";
import {MatPaginator, PageEvent} from "@angular/material/paginator";
import {TeacherService} from "../../services/teacher.service";
import {MatDialog} from "@angular/material/dialog";
import {AddTeacherComponent} from "../add-teacher/add-teacher.component";
import {Student} from "../../model/Student";
import {StudentService} from "../../services/student.service";
import {AddStudentComponent} from "../add-student/add-student.component";
import {MatButton} from "@angular/material/button";
import {MatFormField} from "@angular/material/form-field";
import {MatInput} from "@angular/material/input";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {UpdateSubjectComponent} from "../update-subject/update-subject.component";
import {UpdateStudentComponent} from "../update-student/update-student.component";

@Component({
  selector: 'app-students',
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
    MatHeaderCellDef
  ],
  templateUrl: './students.component.html',
  styleUrl: './students.component.css'
})
export class StudentsComponent {
  dataSource = new MatTableDataSource<Student, MatPaginator>();
  displayedColumns: string[] = ['name','indexNumber', 'averageGrade', 'actions'];
  filters: { [key: string]: string } = {};
  pageSize = 10;
  pageIndex = 0;
  totalItems = 0;

  constructor(private studentService: StudentService, private dialog: MatDialog) {}

  ngOnInit() {
    this.getStudents();
  }

  getStudents() {
    this.studentService.getAllStudents(this.pageIndex, this.pageSize, 'id', 'asc', this.filters)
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
  openAddStudentDialog(): void {
    const dialogRef = this.dialog.open(AddStudentComponent, {
      width: '250px',
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        console.log('Student added:', result);
        this.getStudents();
      }
    });
  }
  openUpdateStudentDialog(student: any): void {
    const dialogRef = this.dialog.open(UpdateStudentComponent, {
      width: '250px',
      data: { student }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.getStudents();
        console.log('Student updated:', result);
      }
    });
  }
}
