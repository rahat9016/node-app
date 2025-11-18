import { Model, Types } from 'mongoose';
import { IGalleryCategory } from '../gallery-category/galleryCategory.interface';

export type IGallery = {
  _id?: string;
  image?: string;
  title: string;
  description: string;
  category: Types.ObjectId[] | IGalleryCategory[]  | string;
  activeStatus?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}


export type GalleryModel = Model<IGallery, Record<string, unknown>>;
