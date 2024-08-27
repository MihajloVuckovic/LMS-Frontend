import {Student} from "./Student";
import {Course} from "./Course";

export interface Enrollment{
  id: number;
  year: number;
  student: Student;
  course: Course;
  student_id: number;
  course_id: number;
}
