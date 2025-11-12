/* eslint-disable no-unused-vars */
import { Model } from 'mongoose';

export type ILeaflet = {
  _id?: string;
  image: string;
  originalName: string;
  size: number;
  mimetype: string;
  activeStatus: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export type ILeafletModel = Model<ILeaflet, Record<string, unknown>>;

export type IPaginationLeaflet = {
  data: ILeaflet[];
  total: number;
};
