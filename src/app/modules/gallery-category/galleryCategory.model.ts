import mongoose, { Schema } from 'mongoose';
import { IGalleryCategory, IGalleryCategoryModel } from './galleryCategory.interface';

const GalleryCategorySchema = new Schema<IGalleryCategory>(
  {
    name: { type: String, required: true, unique: true, trim: true },
    description: { type: String },
    activeStatus: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

const GalleryCategory = mongoose.model<IGalleryCategory, IGalleryCategoryModel>(
  'GalleryCategory',
  GalleryCategorySchema
);
export default GalleryCategory;
