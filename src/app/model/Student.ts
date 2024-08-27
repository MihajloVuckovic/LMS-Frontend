import {User} from "./User";
import {Enrollment} from "./Enrollment";
import {Exam} from "./Exam";

export interface Student extends User{
  indexNumber: string;
  enrollmentYear: number;
  averageGrade: number;
  ectsPoints: number;
  enrollments: Enrollment[];
  exams: Exam[];
}
