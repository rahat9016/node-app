/* eslint-disable no-unused-vars */
import { Model } from 'mongoose';

export enum AdmissionCategory {
  ACADEMIC = "Academic Requirements",
  DOCUMENTS = "Required Documents",
  TESTS = "Additional Tests",
}

export type IAdmissionRequirement = {
  _id?: string;
  name: string;
  admissionCategory: AdmissionCategory;
  points: string[]; 
  activeStatus?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
};

export type IAdmissionModel = Model<IAdmissionRequirement, Record<string, unknown>>;

export type IPaginationAdmission = {
  data: IAdmissionRequirement[];
  total: number;
};
