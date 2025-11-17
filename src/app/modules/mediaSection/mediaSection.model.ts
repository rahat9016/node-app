import mongoose, { Schema } from 'mongoose';
import { IMediaSection } from './mediaSection.interface';

  const mediaSectionSchema = new Schema<IMediaSection>(
  {
    image: {
      type: String,
      required: true,
    },
    originalName: {
      type: String,
      required: true,
    },
    size: {
      type: Number,
      required: true,
    },
    mimetype: {
      type: String,
      required: true,
    },
    sectionType: {
      type: String,
      enum: ['HERO', 'LEAFLET', 'SICK_ROOM', 'LIBRARY_ROOM'],
      default: 'HERO',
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

export const MediaSection = mongoose.model<IMediaSection>('MediaSection', mediaSectionSchema);

