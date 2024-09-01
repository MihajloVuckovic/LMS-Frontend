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
import {University} from "../../model/University";
import {UniversityService} from "../../services/university.service";
import {MatButton} from "@angular/material/button";
import {UpdateSubjectComponent} from "../update-subject/update-subject.component";
import {UpdateUniversityComponent} from "../update-university/update-university.component";
import {AddUniversityComponent} from "../add-university/add-university.component";

@Component({
  selector: 'app-university-administration',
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
  templateUrl: './university-administration.component.html',
  styleUrl: './university-administration.component.css'
})
export class UniversityAdministrationComponent {
  dataSource = new MatTableDataSource<University, MatPaginator>();
  displayedColumns: string[] = ['name','address','actions'];
  filters: { [key: string]: string } = {};
  pageSize = 10;
  pageIndex = 0;
  totalItems = 0;

  constructor(private universityService: UniversityService, private dialog: MatDialog) {}

  ngOnInit() {
    this.getUniversities();
  }

  getUniversities() {
    this.universityService.getAllUniversities(this.pageIndex, this.pageSize, 'id', 'asc', this.filters)
      .subscribe(data => {
        this.dataSource.data = data.content;
        this.totalItems = data.totalElements;
      });
  }

  onPageChange(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.getUniversities();
  }
  openAddUniversityDialog(): void {
    const dialogRef = this.dialog.open(AddUniversityComponent, {
      width: '250px',
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.getUniversities();
        console.log('University added:', result);
      }
    });
  }
  openUpdateUniversityDialog(university: any): void {
    const dialogRef = this.dialog.open(UpdateUniversityComponent, {
      width: '250px',
      data: { university }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.getUniversities();
        console.log('University updated:', result);
      }
    });
  }
}
