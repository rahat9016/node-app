import { Model } from 'mongoose';

export type IOfficeStaffs = {
  _id?: string;
  image: string;
  name: string;
  designation: string;
  activeStatus?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
};

export type OfficeStaffsModel = Model<IOfficeStaffs, Record<string, unknown>>;
