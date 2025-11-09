/* eslint-disable no-unused-vars */
import { Model } from 'mongoose';

export type IFaculty = {
  _id?: string;
  name: string;
  description?: string;
  activeStatus?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
};

export type IFacultyModel = Model<IFaculty, Record<string, unknown>>;

export type IPaginationAdmission = {
  data: IFaculty[];
  total: number;
};
