import {Subject} from "./Subject";
import {Student} from "./Student";

export interface Exam{
   id: number;
   type: string;
   date: string;
   maxPoints: number;
   obtainedPoints: number;
   passed: boolean;
   grade: string;
   subject: Subject;
   student: Student;
   subject_id: number;
   student_id: number;
}
