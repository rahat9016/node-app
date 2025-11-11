import { Schema, model } from 'mongoose';
import { BlogModel, IFacultyTeacher } from './facultyTeacher.interface';

const FacultyTeacherSchema = new Schema<IFacultyTeacher>(
  {
    name: { type: String, required: true },
    position: { type: String, required: true },
    dateOfJoining: { type: String, required: true },
    dateOfJoiningISO: { type: String, required: true },
    email: { type: String, required: true },
    mobile: { type: String, required: true },
    image: { type: String, required: true },
    faculty: {
      type: Schema.Types.ObjectId,
      ref: 'Faculty',
      required: true,
    },
    activeStatus: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

export const Blog = model<IFacultyTeacher, BlogModel>(
  'FacultyTeacher',
  FacultyTeacherSchema
);
