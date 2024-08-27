import {Faculty} from "./Faculty";

export interface University{
  id: number;
  name: string;
  address: string;
  contactInfo: string;
  faculties: Faculty[];
}
