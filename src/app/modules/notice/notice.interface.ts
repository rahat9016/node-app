/* eslint-disable no-unused-vars */
import { Model } from 'mongoose';

export type INotice = {
  _id?: string;
  name: string;
  noticeType: string
  activeStatus?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
};

export type INoticeModel = Model<INotice, Record<string, unknown>>;

export type IPaginationAdmission = {
  data: INotice[];
  total: number;
};
