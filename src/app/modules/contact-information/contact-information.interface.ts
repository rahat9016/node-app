/* eslint-disable no-unused-vars */
import { Model } from 'mongoose';

export type IContactInformation = {
  _id?: string;
  location: string;
  phoneNumbers: string[];
  emails: string[];
  officeTime: string;
  activeStatus?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
};

export type IContactInformationModel = Model<IContactInformation, Record<string, unknown>>;

export type IPaginationContactInformation = {
  data: IContactInformation[];
  total: number;
};
