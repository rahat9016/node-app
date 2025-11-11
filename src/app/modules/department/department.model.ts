import mongoose, { Schema } from 'mongoose';
import { IDepartment, IDepartmentModel } from './department.interface';

const DepartmentSchema = new Schema<IDepartment>(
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

const Department = mongoose.model<IDepartment, IDepartmentModel>(
  'Department',
  DepartmentSchema
);
export default Department;
