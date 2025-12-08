import { Model } from 'mongoose';

export type ISchoolNotice = {
  file: string;
  activeStatus: boolean;
}


export type SchoolNoticeModel = Model<ISchoolNotice, Record<string, unknown>>;
