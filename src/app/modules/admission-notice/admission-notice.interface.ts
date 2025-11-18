import { Model } from 'mongoose';

export type IAdmissionNotice = {
  _id?: string;
  image?: string;
  title: string;
  description: string;
  activeStatus?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}


export type AdmissionNoticeModel = Model<IAdmissionNotice, Record<string, unknown>>;
