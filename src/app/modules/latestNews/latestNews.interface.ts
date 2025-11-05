/* eslint-disable no-unused-vars */
import { Document, Model } from 'mongoose';

export type ILatestNews = {
    name: string;
} & Document;

export type ILatestNewsModel = Model<ILatestNews, Record<string, unknown>>;


export type PaginationUser = {
  data: ILatestNews[];
  total: number;
};