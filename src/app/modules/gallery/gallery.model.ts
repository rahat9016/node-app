import { Schema, model } from 'mongoose';
import { IGallery } from './gallery.interface';

const gallerySchema = new Schema<IGallery>(
  {
    image: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, required: false },
    category: [
      {
        type: Schema.Types.ObjectId,
        ref: 'GalleryCategory',
        required: true,
      },
    ],
    activeStatus: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Gallery = model<IGallery>('Gallery', gallerySchema);
