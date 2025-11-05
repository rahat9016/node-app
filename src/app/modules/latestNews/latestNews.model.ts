import { Schema, model } from 'mongoose';
import { ILatestNews, ILatestNewsModel } from './latestNews.interface';

const LatestNewsSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    activeStatus: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export const LatestNews = model<ILatestNews, ILatestNewsModel>(
  'LatestNews',
  LatestNewsSchema
);
