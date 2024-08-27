import {Course} from "./Course";
import {User} from "./User";

export interface Notification{
  id: number;
  title: string;
  content: string;
  date: string;
  course: Course;
  user: User;
  course_id: number;
  user_id: number;
}
