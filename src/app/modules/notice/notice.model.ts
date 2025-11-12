import mongoose, { Schema } from 'mongoose';
import { INotice, INoticeModel } from './notice.interface';

const NoticeSchema = new Schema<INotice>(
  {
    name: { type: String, required: true, unique: true, trim: true },
    activeStatus: {
      type: Boolean,
      default: true,
    },
    noticeType: {
      type: String,
      enum: ['school_notice', 'latest_notice'],
      default: 'latest_notice',
      required: true,
    },
  },
  { timestamps: true }
);

const Notice = mongoose.model<INotice, INoticeModel>(
  'Notice',
  NoticeSchema
);
export default Notice;
