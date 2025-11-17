import { Schema, model } from 'mongoose';
import { IOfficeStaffs } from './officeStaffs.interface';

const officeStaffsSchema = new Schema<IOfficeStaffs>(
  {
    image: { type: String, required: true },
    name: { type: String, required: true },
    designation: { type: String, required: true },
    activeStatus: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const OfficeStaff = model<IOfficeStaffs>('OfficeStaff', officeStaffsSchema);
