import { Schema, model } from 'mongoose';
import { IAdmissionNotice } from './admission-notice.interface';

const admissionNoticeSchema = new Schema<IAdmissionNotice>(
  {
    image: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, required: false },
    activeStatus: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const AdmissionNotice = model<IAdmissionNotice>(
  'AdmissionNotice',
  admissionNoticeSchema
);
