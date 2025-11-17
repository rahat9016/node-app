/* eslint-disable no-unused-vars */
import { Model } from 'mongoose';

export type IGalleryCategory = {
  _id?: string;
  name: string;
  description?: string;
  activeStatus?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
};

export type IGalleryCategoryModel = Model<IGalleryCategory, Record<string, unknown>>;

export type IPaginationGalleryCategory = {
  data: IGalleryCategory[];
  total: number;
};
