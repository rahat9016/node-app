import { Schema, model } from 'mongoose';
import { ITeacher } from './teacher.interface';

const teacherSchema = new Schema<ITeacher>(
  {
    image: { type: String, required: true },
    name: { type: String, required: true },
    position: { type: String, required: true },
    dateOfJoining: { type: Date, required: true },
    email: { type: String, required: false },
    mobile: { type: String, required: true },
    department: {
      type: Schema.Types.ObjectId,
      ref: 'Department',
      required: true,
    },
    activeStatus: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Teacher = model<ITeacher>('Teacher', teacherSchema);

