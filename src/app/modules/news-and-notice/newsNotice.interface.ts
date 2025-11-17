import { Model, Types } from 'mongoose';
import { INewsTag } from '../newsTag/newsTag.interface';

export type INewsNotice = {
  _id?: string;
 image: string;
  title: string;
  description: string;
  newsTags?: Types.ObjectId[] | INewsTag[];
  activeStatus?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}


export type TeacherModel = Model<INewsNotice, Record<string, unknown>>;
