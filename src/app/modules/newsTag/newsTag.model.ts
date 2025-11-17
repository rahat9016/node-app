import { Schema, model } from 'mongoose';
import { INewsTag } from './newsTag.interface';



const newsTagSchema = new Schema<INewsTag>(
  {
    name: { type: String, required: true, unique: true },
    activeStatus: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const NewsTag = model<INewsTag>('NewsTag', newsTagSchema);
