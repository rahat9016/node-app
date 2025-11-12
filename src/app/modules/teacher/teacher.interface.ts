import { Model, Types } from 'mongoose';

export type ITeacher = {
  _id?: string;
  image?: string;
  name: string;
  position: string;
  dateOfJoining: Date;
  email?: string;
  mobile: string;
  department: Types.ObjectId;
  activeStatus?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}


export type TeacherModel = Model<ITeacher, Record<string, unknown>>;
