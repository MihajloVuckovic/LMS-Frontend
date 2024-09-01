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
import {UpdateCourseComponent} from "../update-course/update-course.component";
import {Admin} from "../../model/Admin";
import {UpdateAdminComponent} from "../update-admin/update-admin.component";
import {AddAdminComponent} from "../add-admin/add-admin.component";
import {AdminService} from "../../services/admin.service";
import {MatButton} from "@angular/material/button";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {MatFormField} from "@angular/material/form-field";
import {MatInput} from "@angular/material/input";

@Component({
  selector: 'app-admins',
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
  templateUrl: './admins.component.html',
  styleUrl: './admins.component.css'
})
export class AdminsComponent {
  dataSource = new MatTableDataSource<Admin, MatPaginator>();
  displayedColumns: string[] = ['name','employeeId','actions'];
  filters: { [key: string]: string } = {};
  pageSize = 10;
  pageIndex = 0;
  totalItems = 0;

  constructor(private adminService: AdminService, private dialog: MatDialog) {}

  ngOnInit() {
    this.getAdmins();
  }

  getAdmins() {
    this.adminService.getAllAdmins(this.pageIndex, this.pageSize, 'id', 'asc', this.filters)
      .subscribe(data => {
        this.dataSource.data = data.content;
        this.totalItems = data.totalElements;
      });
  }

  onPageChange(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.getAdmins();
  }
  openAddAdminDialog(): void {
    const dialogRef = this.dialog.open(AddAdminComponent, {
      width: '250px',
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.getAdmins();
        console.log('Admin added:', result);
      }
    });
  }
  openUpdateAdminDialog(admin: any): void {
    const dialogRef = this.dialog.open(UpdateAdminComponent, {
      width: '250px',
      data: { admin }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.getAdmins();
        console.log('Admin updated:', result);
      }
    });
  }
}
