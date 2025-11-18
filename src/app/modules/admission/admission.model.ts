import mongoose, { Schema } from 'mongoose';
import { AdmissionCategory, IAdmissionModel, IAdmissionRequirement } from './admission.interface';


const AdmissionSchema = new Schema<IAdmissionRequirement>(
  {
    name: { type: String, required: true, unique: true, trim: true },
     admissionCategory: {
      type: String,
      enum: Object.values(AdmissionCategory),
      required: true,
    },
    points: {
      type: [String],
      required: true,
    },
    activeStatus: {
      type: Boolean,
      default: true,
    },
    
  },
  { timestamps: true }
);

const Admission = mongoose.model<IAdmissionRequirement, IAdmissionModel>(
  'Admission',
  AdmissionSchema
);
export default Admission;
