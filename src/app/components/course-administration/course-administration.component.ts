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
import {Course} from "../../model/Course";
import {CourseService} from "../../services/course.service";
import {MatButton} from "@angular/material/button";
import {MatFormField} from "@angular/material/form-field";
import {MatInput} from "@angular/material/input";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {UpdateSubjectComponent} from "../update-subject/update-subject.component";
import {UpdateCourseComponent} from "../update-course/update-course.component";
import {AddCourseComponent} from "../add-course/add-course.component";

@Component({
  selector: 'app-course-administration',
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
  templateUrl: './course-administration.component.html',
  styleUrl: './course-administration.component.css'
})
export class CourseAdministrationComponent {
  dataSource = new MatTableDataSource<Course, MatPaginator>();
  displayedColumns: string[] = ['name','description','faculty', 'actions'];
  filters: { [key: string]: string } = {};
  pageSize = 10;
  pageIndex = 0;
  totalItems = 0;

  constructor(private courseService: CourseService, private dialog: MatDialog) {}

  ngOnInit() {
    this.getCourses();
  }

  getCourses() {
    this.courseService.getAllCourses(this.pageIndex, this.pageSize, 'id', 'asc', this.filters)
      .subscribe(data => {
        this.dataSource.data = data.content;
        this.totalItems = data.totalElements;
      });
  }

  onPageChange(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.getCourses();
  }
  openAddCoursesDialog(): void {
    const dialogRef = this.dialog.open(AddCourseComponent, {
      width: '250px',
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.getCourses();
        console.log('Course added:', result);
      }
    });
  }
  openUpdateCourseDialog(course: any): void {
    const dialogRef = this.dialog.open(UpdateCourseComponent, {
      width: '250px',
      data: { course }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.getCourses();
        console.log('Course updated:', result);
      }
    });
  }
}
