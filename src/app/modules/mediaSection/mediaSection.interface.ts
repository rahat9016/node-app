/* eslint-disable no-unused-vars */
import { Model } from 'mongoose';

export type IMediaSection = {
  _id?: string;
  image: string;
  originalName: string;
  size: number;
  mimetype: string;
  activeStatus: boolean;
  sectionType: string;
  createdAt: Date;
  updatedAt: Date;
};

export type IMediaSectionModel = Model<IMediaSection, Record<string, unknown>>;

export type IPaginationMediaSection = {
  data: IMediaSection[];
  total: number;
};
