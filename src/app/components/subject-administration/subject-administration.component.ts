import { Component } from '@angular/core';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell, MatHeaderCellDef,
  MatHeaderRow, MatHeaderRowDef, MatRow, MatRowDef, MatTable,
  MatTableDataSource
} from "@angular/material/table";
import {Course} from "../../model/Course";
import {MatPaginator, PageEvent} from "@angular/material/paginator";
import {CourseService} from "../../services/course.service";
import {MatDialog} from "@angular/material/dialog";
import {AddTeacherComponent} from "../add-teacher/add-teacher.component";
import {Subject} from "../../model/Subject";
import {SubjectService} from "../../services/subject.service";
import {MatButton} from "@angular/material/button";
import {FormsModule} from "@angular/forms";
import {MatFormField} from "@angular/material/form-field";
import {MatInput} from "@angular/material/input";
import {AddGradeDialogComponent} from "../add-grade-dialog/add-grade-dialog.component";
import {UpdateSubjectComponent} from "../update-subject/update-subject.component";
import {AddSubjectComponent} from "../add-subject/add-subject.component";

@Component({
  selector: 'app-subject-administration',
  standalone: true,
  imports: [
    MatButton,
    MatCell,
    MatCellDef,
    MatColumnDef,
    MatHeaderCell,
    MatHeaderRow,
    MatHeaderRowDef,
    MatPaginator,
    MatRow,
    MatRowDef,
    MatTable,
    FormsModule,
    MatFormField,
    MatInput,
    MatHeaderCellDef
  ],
  templateUrl: './subject-administration.component.html',
  styleUrl: './subject-administration.component.css'
})
export class SubjectAdministrationComponent {
  dataSource = new MatTableDataSource<Subject, MatPaginator>();
  displayedColumns: string[] = ['name','syllabus','ectsPoints', 'teacher', 'course', 'actions'];
  filters: { [key: string]: string } = {};
  pageSize = 10;
  pageIndex = 0;
  totalItems = 0;

  constructor(private subjectService: SubjectService, private dialog: MatDialog) {}

  ngOnInit() {
    this.getSubjects();
  }

  getSubjects() {
    this.subjectService.getAllSubjects(this.pageIndex, this.pageSize, 'id', 'asc', this.filters)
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
  openAddSubjectDialog(): void {
    const dialogRef = this.dialog.open(AddSubjectComponent, {
      width: '250px',
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.getSubjects();
        console.log('Subject added:', result);
      }
    });
  }
  openUpdateSubjectDialog(exam: any): void {
    const dialogRef = this.dialog.open(UpdateSubjectComponent, {
      width: '250px',
      data: { exam }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.getSubjects();
        console.log('Subject updated:', result);
      }
    });
  }
}
