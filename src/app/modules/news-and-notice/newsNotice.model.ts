import { Schema, model } from 'mongoose';
import { INewsNotice } from './newsNotice.interface';

const newsNoticeSchema = new Schema<INewsNotice>(
  {
    image: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    newsTags: [
      {
        type: Schema.Types.ObjectId,
        ref: 'NewsTag',
        required: false,
      },
    ],
    activeStatus: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const NewsNotice = model<INewsNotice>('NewsNotice', newsNoticeSchema);

