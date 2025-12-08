import { Schema, model } from 'mongoose';
import { ISchoolNotice } from './school-notice.interface';




const schoolNoticeSchema = new Schema<ISchoolNotice>(
  {
    file: { type: String, required: true },

    activeStatus: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const SchoolNotice = model<ISchoolNotice>(
  "SchoolNotice",
  schoolNoticeSchema
);
