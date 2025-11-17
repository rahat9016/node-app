import { Model } from 'mongoose';

export type INewsTag = {
  name: string;
  activeStatus?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export type TeacherModel = Model<INewsTag, Record<string, unknown>>;
