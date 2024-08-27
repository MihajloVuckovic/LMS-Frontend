import {University} from "./University";
import {Course} from "./Course";

export interface Faculty{
  id: number;
  name: string;
  address: string;
  city: string;
  contactInfo: string;
  university: University;
  courses: Course[];
  university_id: number;
}
