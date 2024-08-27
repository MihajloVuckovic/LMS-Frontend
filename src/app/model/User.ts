import {Role} from "./Role";
import {Notification} from "./Notification";

export interface User{
  id: number;
  firstName: string;
  lastName: string;
  username: string;
  password: string;
  email: string;
  role: Role;
  notifications: Notification[];
}
