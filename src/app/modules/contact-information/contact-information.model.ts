import mongoose, { Schema } from 'mongoose';
import {
  IContactInformation,
  IContactInformationModel,
} from './contact-information.interface';

const ContactInformationSchema = new Schema<IContactInformation>(
  {
    location: { type: String, required: true, trim: true },
    phoneNumbers: { type: [String], required: true },
    emails: { type: [String], required: true },
    officeTime: { type: String, required: true },
    activeStatus: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

const ContactInformation = mongoose.model<
  IContactInformation,
  IContactInformationModel
>('ContactInformation', ContactInformationSchema);
export default ContactInformation;
