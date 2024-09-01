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
import {Faculty} from "../../model/Faculty";
import {FacultyService} from "../../services/faculty.service";
import {MatButton} from "@angular/material/button";
import {UpdateSubjectComponent} from "../update-subject/update-subject.component";
import {UpdateFacultyComponent} from "../update-faculty/update-faculty.component";
import {AddFacultyComponent} from "../add-faculty/add-faculty.component";

@Component({
  selector: 'app-faculty-administration',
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
    MatHeaderCellDef
  ],
  templateUrl: './faculty-administration.component.html',
  styleUrl: './faculty-administration.component.css'
})
export class FacultyAdministrationComponent {
  dataSource = new MatTableDataSource<Faculty, MatPaginator>();
  displayedColumns: string[] = ['name','address','city','actions'];
  filters: { [key: string]: string } = {};
  pageSize = 10;
  pageIndex = 0;
  totalItems = 0;

  constructor(private facultyService: FacultyService, private dialog: MatDialog) {}

  ngOnInit() {
    this.getFaculties();
  }

  getFaculties() {
    this.facultyService.getAllFaculties(this.pageIndex, this.pageSize, 'id', 'asc', this.filters)
      .subscribe(data => {
        this.dataSource.data = data.content;
        this.totalItems = data.totalElements;
      });
  }

  onPageChange(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.getFaculties();
  }
  openAddFacultyDialog(): void {
    const dialogRef = this.dialog.open(AddFacultyComponent, {
      width: '250px',
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.getFaculties();
        console.log('Faculty added:', result);
      }
    });
  }
  openUpdateFacultyDialog(faculty: any): void {
    const dialogRef = this.dialog.open(UpdateFacultyComponent, {
      width: '250px',
      data: { faculty }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.getFaculties();
        console.log('Faculty updated:', result);
      }
    });
  }
}
