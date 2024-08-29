import { Routes } from '@angular/router';
import {TeacherTableComponent} from "./components/teacher-table/teacher-table.component";
import {StudentTableComponent} from "./components/student-table/student-table.component";
import {LoginComponent} from "./components/login/login.component";
import {LogoutComponent} from "./components/logout/logout.component";

export const routes: Routes = [
  {path: 'teacherStudents', component: TeacherTableComponent},
  {path: 'studentSubjects', component: StudentTableComponent},
  {path: 'login', component:LoginComponent},
  {path: '', redirectTo: '/login', pathMatch: 'full'},
  {path: 'logout', component:LogoutComponent}
];
