import { Component } from '@angular/core';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from "@angular/forms";
import {ExamService} from "../../services/exam.service";
import {Router} from "@angular/router";
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell, MatHeaderCellDef,
  MatHeaderRow, MatHeaderRowDef, MatRow, MatRowDef, MatTable,
  MatTableDataSource
} from "@angular/material/table";
import {Enrollment} from "../../model/Enrollment";
import {MatPaginator, PageEvent} from "@angular/material/paginator";
import {EnrollmentService} from "../../services/enrollment.service";
import {Exam} from "../../model/Exam";
import {MatButton} from "@angular/material/button";
import {AddGradeDialogComponent} from "../add-grade-dialog/add-grade-dialog.component";
import {MatDialog} from "@angular/material/dialog";
import {MatFormField} from "@angular/material/form-field";
import {MatInput} from "@angular/material/input";

@Component({
  selector: 'app-grade-exam',
  standalone: true,
  imports: [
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
    MatButton,
    MatHeaderCellDef,
    MatFormField,
    MatInput,
    ReactiveFormsModule,
    FormsModule
  ],
  templateUrl: './grade-exam.component.html',
  styleUrl: './grade-exam.component.css'
})
export class GradeExamComponent {
  dataSource = new MatTableDataSource<Exam, MatPaginator>();
  displayedColumns: string[] = ['subject','student', 'date', 'grade','maxPoints', 'obtainedPoints', 'passed','actions'];
  filters: { [key: string]: string } = {};
  pageSize = 10;
  pageIndex = 0;
  totalItems = 0;

  constructor(private examService: ExamService, private dialog: MatDialog) {}

  ngOnInit() {
    this.getExams();
  }

  getExams() {
    this.examService.getAllExamsGrade(this.pageIndex, this.pageSize, 'id', 'asc', this.filters)
      .subscribe(data => {
        this.dataSource.data = data.content;
        this.totalItems = data.totalElements;
      });
  }

  onPageChange(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.getExams();
  }
  openAddGradeDialog(exam: any): void {
    const dialogRef = this.dialog.open(AddGradeDialogComponent, {
      width: '250px',
      data: { exam }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.getExams();
        console.log('Grade added:', result);
      }
    });
  }
}
