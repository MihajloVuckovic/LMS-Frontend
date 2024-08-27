import {Course} from "./Course";
import {Teacher} from "./Teacher";
import {Exam} from "./Exam";

export interface Subject{
  id: number;
  name: string;
  syllabus: string;
  ectsPoints: number;
  course: Course;
  teacher: Teacher;
  exams: Exam[];
  course_id: number;
  teacher_id: number;
}
