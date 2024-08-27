import {User} from "./User";
import {Subject} from "./Subject";

export interface Teacher extends User{
  employeeId: string;
  title: string;
  subjects: Subject[];
}
