import { Model } from 'mongoose';

export type IPageSection = {
  title: string;
  image: string;
  description: string;
  activeStatus: boolean;
};

export type BlogModel = Model<IPageSection, Record<string, unknown>>;
