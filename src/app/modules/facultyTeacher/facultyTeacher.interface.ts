import { Model, Types } from 'mongoose';

export type IFacultyTeacher = {
  _id?: string;
  name: string;
  position: string;
  dateOfJoining: string;     
  dateOfJoiningISO: string; 
  email: string;
  mobile: string;
  image: string;
  faculty: Types.ObjectId;
  activeStatus?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export type BlogModel = Model<IFacultyTeacher, Record<string, unknown>>;
