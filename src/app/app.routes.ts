import { Routes } from '@angular/router';
import {TeacherTableComponent} from "./components/teacher-students/teacher-table.component";
import {StudentTableComponent} from "./components/student-subjects/student-table.component";
import {LoginComponent} from "./components/login/login.component";
import {LogoutComponent} from "./components/logout/logout.component";
import {FacultyCardsComponent} from "./components/faculty-cards/faculty-cards.component";
import {UniversityCardsComponent} from "./components/university-cards/university-cards.component";
import {CoursesCardsComponent} from "./components/courses-cards/courses-cards.component";
import {SubjectSyllabusCardComponent} from "./components/subject-syllabus-card/subject-syllabus-card.component";
import {RegisterComponent} from "./components/register/register.component";
import {ExamTableComponent} from "./components/exam-table/exam-table.component";
import {EnrollmentsTableComponent} from "./components/enrollments-table/enrollments-table.component";
import {EvaluationInstrumentComponent} from "./components/evaluation-instrument/evaluation-instrument.component";
import {GradeExamComponent} from "./components/grade-exam/grade-exam.component";
import {EnrollStudentComponent} from "./components/enroll-student/enroll-student.component";
import {TeachersComponent} from "./components/teachers/teachers.component";
import {RegisteredUsersComponent} from "./components/registered-users/registered-users.component";
import {StudentsComponent} from "./components/students/students.component";
import {CourseAdministrationComponent} from "./components/course-administration/course-administration.component";
import {
  UniversityAdministrationComponent
} from "./components/university-administration/university-administration.component";
import {FacultyAdministrationComponent} from "./components/faculty-administration/faculty-administration.component";
import {AddTeacherComponent} from "./components/add-teacher/add-teacher.component";
import {AddStudentComponent} from "./components/add-student/add-student.component";
import {AddAdminComponent} from "./components/add-admin/add-admin.component";
import {AdminsComponent} from "./components/admins/admins.component";
import {StaffComponent} from "./components/staff/staff.component";
import {NotificationCardsComponent} from "./components/notification-cards/notification-cards.component";
import {SubjectAdministrationComponent} from "./components/subject-administration/subject-administration.component";
import {ProfileComponent} from "./components/profile/profile.component";
import {AddNotificationComponent} from "./components/add-notification/add-notification.component";

export const routes: Routes = [
  {path: 'teacherStudents', component: TeacherTableComponent},
  {path: 'studentSubjects', component: StudentTableComponent},
  {path: 'login', component:LoginComponent},
  {path: 'faculties', component: FacultyCardsComponent},
  {path: 'universities', component: UniversityCardsComponent},
  {path: 'courses', component: CoursesCardsComponent},
  {path: 'subjects', component:SubjectSyllabusCardComponent},
  {path: 'register', component:RegisterComponent},
  {path: 'exams', component:ExamTableComponent},
  {path: 'enrollments', component:EnrollmentsTableComponent},
  {path: 'evaluationInstrument', component: EvaluationInstrumentComponent},
  {path: 'examGrade', component:GradeExamComponent},
  {path: 'enrollStudent', component:EnrollStudentComponent},
  {path:'teachers', component:TeachersComponent},
  {path: 'registeredUsers', component:RegisteredUsersComponent},
  {path: 'students', component:StudentsComponent},
  {path: 'admins', component:AdminsComponent},
  {path: 'staff', component:StaffComponent},
  {path: 'notifications', component: NotificationCardsComponent},
  {path: 'subjectAdministration', component: SubjectAdministrationComponent},
  {path: 'courseAdministration', component:CourseAdministrationComponent},
  {path: 'universityAdministration', component: UniversityAdministrationComponent},
  {path: 'facultyAdministration', component:FacultyAdministrationComponent},
  {path: 'profile', component:ProfileComponent},
  {path: 'addNotification', component:AddNotificationComponent},
  {path: '', redirectTo: '/universities', pathMatch: 'full'},
  {path: 'logout', component:LogoutComponent}
];
