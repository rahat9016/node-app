import mongoose, { Schema } from 'mongoose';
import { ILeaflet } from './leaflet.interface';

  const leafletSchema = new Schema<ILeaflet>(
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
    activeStatus: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export const Leaflet = mongoose.model<ILeaflet>('Leaflet', leafletSchema);

