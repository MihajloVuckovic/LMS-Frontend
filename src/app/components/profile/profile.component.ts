import { Component } from '@angular/core';
import {University} from "../../model/University";
import {UniversityService} from "../../services/university.service";
import {MatPaginator, PageEvent} from "@angular/material/paginator";
import {AdminService} from "../../services/admin.service";
import {TeacherService} from "../../services/teacher.service";
import {StudentService} from "../../services/student.service";
import {StaffService} from "../../services/staff.service";
import {UserService} from "../../services/user.service";
import {MatCard, MatCardContent, MatCardHeader, MatCardTitle} from "@angular/material/card";
import {NgForOf, NgIf} from "@angular/common";
import {MatButton} from "@angular/material/button";
import {Teacher} from "../../model/Teacher";
import {UpdateTeacherComponent} from "../update-teacher/update-teacher.component";
import {MatDialog} from "@angular/material/dialog";
import {UpdateAdminComponent} from "../update-admin/update-admin.component";
import {UpdateStaffComponent} from "../update-staff/update-staff.component";
import {UpdateStudentComponent} from "../update-student/update-student.component";
import {UpdateUserComponent} from "../update-user/update-user.component";
import {Router} from "@angular/router";

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    MatCard,
    MatCardContent,
    MatCardHeader,
    MatCardTitle,
    MatPaginator,
    NgForOf,
    NgIf,
    MatButton
  ],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {
  dataSource: any;
  user_id: number = parseInt(localStorage.getItem('user_id') || '0');
  constructor(private adminService: AdminService,private teacherService: TeacherService,private studentService: StudentService
  ,private staffService: StaffService,private userService: UserService,private dialog: MatDialog,private router: Router) {}

  ngOnInit() {
    this.getProfile();
  }

  getProfile() {
    if(this.isAdmin) {
      this.adminService.getOneAdmin(this.user_id)
        .subscribe(data => {
            this.dataSource = data;
        });
    }else if(this.isTeacher){
      this.teacherService.getOneTeacher(this.user_id)
        .subscribe(data =>{
          this.dataSource = data;
        })
    }else if(this.isStudent){
      this.studentService.getOneStudent(this.user_id)
        .subscribe(data =>{
          this.dataSource = data;
        })
    }else if(this.isStaff){
      this.staffService.getOneStaff(this.user_id)
        .subscribe(data =>{
          this.dataSource = data;
        })
    }else if(this.isRegistered){
      this.userService.getOneUser(this.user_id)
        .subscribe(data =>{
          this.dataSource = data;
        })
    }
  }
  get isStudent(): boolean {
    return localStorage.getItem('role') === 'ROLE_STUDENT';
  }

  get isTeacher(): boolean {
    return localStorage.getItem('role') === 'ROLE_TEACHER';
  }

  get isAdmin(): boolean {
    return localStorage.getItem('role') === 'ROLE_ADMIN';
  }

  get isStaff(): boolean {
    return localStorage.getItem('role') === 'ROLE_STAFF';
  }

  get isRegistered(): boolean{
    return localStorage.getItem('role') === 'ROLE_REGISTERED';
  }
  openUpdateTeacherDialog(teacher: Teacher): void {
    const dialogRef = this.dialog.open(UpdateTeacherComponent, {
      width: '250px',
      data: { teacher }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.getProfile();
        console.log('Teacher updated:', result);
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
        this.getProfile();
        console.log('Admin updated:', result);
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
        this.getProfile();
        console.log('Staff member updated:', result);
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
        this.getProfile();
        console.log('Student updated:', result);
      }
    });
  }
  openUserUpdateDialog(user: any): void {
    const dialogRef = this.dialog.open(UpdateUserComponent, {
      width: '250px',
      data: { user }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.getProfile();
        console.log('User updated:', result);
      }
    });
  }
  deleteUser(id: number){
    if(this.isAdmin) {
      this.adminService.removeAdmin(id)
        .subscribe(data => {
          this.router.navigate(["logout"])
        });
    }else if(this.isTeacher){
      this.teacherService.removeTeacher(id)
        .subscribe(data =>{
          this.router.navigate(["logout"])
        })
    }else if(this.isStudent){
      this.studentService.removeStudent(id)
        .subscribe(data =>{
          this.router.navigate(["logout"])
        })
    }else if(this.isStaff){
      this.staffService.removeStaff(id)
        .subscribe(data =>{
          this.router.navigate(["logout"])
        })
    }else if(this.isRegistered){
      this.userService.removeUser(id)
        .subscribe(data =>{
          this.router.navigate(["logout"])
        })
    }
  }
}
