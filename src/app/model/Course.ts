import {Faculty} from "./Faculty";
import {Subject} from "./Subject";
import {Enrollment} from "./Enrollment";
import {Notification} from "./Notification";

export interface Course{
  id: number;
  name: string;
  description: string;
  faculty: Faculty;
  subjects: Subject[];
  enrollments: Enrollment[];
  notifications: Notification[];
  faculty_id: number;
}
