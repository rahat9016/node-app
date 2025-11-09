import mongoose, { Schema } from 'mongoose';
import { IFaculty, IFacultyModel } from './faculty.interface';

const FacultySchema = new Schema<IFaculty>(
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

const Faculty = mongoose.model<IFaculty, IFacultyModel>(
  'Faculty',
  FacultySchema
);
export default Faculty;
