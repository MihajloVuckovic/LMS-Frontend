import {User} from "./User";

export interface Staff extends User{
  employeeId: string;
  position: string;
}
