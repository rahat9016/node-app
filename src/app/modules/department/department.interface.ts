/* eslint-disable no-unused-vars */
import { Model } from 'mongoose';

export type IDepartment = {
  _id?: string;
  name: string;
  description?: string;
  activeStatus?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
};

export type IDepartmentModel = Model<IDepartment, Record<string, unknown>>;

export type IPaginationAdmission = {
  data: IDepartment[];
  total: number;
};
