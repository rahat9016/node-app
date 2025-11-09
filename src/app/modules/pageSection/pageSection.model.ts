import { Schema, model } from 'mongoose';
import { BlogModel, IPageSection } from './pageSection.interface';

const PageSectionSchema = new Schema<IPageSection>(
  {
    title: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: false,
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

export const Blog = model<IPageSection, BlogModel>('Blog', PageSectionSchema);
