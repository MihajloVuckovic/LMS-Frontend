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
import {Staff} from "../../model/Staff";
import {StaffService} from "../../services/staff.service";
import {MatButton} from "@angular/material/button";
import {MatFormField} from "@angular/material/form-field";
import {MatInput} from "@angular/material/input";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {AddStaffComponent} from "../add-staff/add-staff.component";
import {UpdateSubjectComponent} from "../update-subject/update-subject.component";
import {UpdateStaffComponent} from "../update-staff/update-staff.component";

@Component({
  selector: 'app-staff',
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
  templateUrl: './staff.component.html',
  styleUrl: './staff.component.css'
})
export class StaffComponent {
  dataSource = new MatTableDataSource<Staff, MatPaginator>();
  displayedColumns: string[] = ['name','position','employeeId','actions'];
  filters: { [key: string]: string } = {};
  pageSize = 10;
  pageIndex = 0;
  totalItems = 0;

  constructor(private staffService: StaffService, private dialog: MatDialog) {}

  ngOnInit() {
    this.getStaff();
  }

  getStaff() {
    this.staffService.getAllStaff(this.pageIndex, this.pageSize, 'id', 'asc', this.filters)
      .subscribe(data => {
        this.dataSource.data = data.content;
        this.totalItems = data.totalElements;
      });
  }

  onPageChange(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.getStaff();
  }
  openAddStaffDialog(): void {
    const dialogRef = this.dialog.open(AddStaffComponent, {
      width: '250px',
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.getStaff();
        console.log('Staff added:', result);
      }
    });
  }
  openUpdateStaffDialog(staff: any): void {
    const dialogRef = this.dialog.open(UpdateStaffComponent, {
      width: '250px',
      data: { staff }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.getStaff();
        console.log('Staff member updated:', result);
      }
    });
  }
}
