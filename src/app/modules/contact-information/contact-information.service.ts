import httpStatus from 'http-status';
import ApiError from '../../../errors/ApiError';
import { IContactInformation } from './contact-information.interface';
import ContactInformation from './contact-information.model';

const createContactInfo = async (payload: Partial<IContactInformation>) => {
  const exist = await ContactInformation.findOne();
  if (exist) {
    throw new ApiError(409, 'Contact info already exists');
  }
  return await ContactInformation.create(payload);
};

const updateContactInfo = async (
  payload: Partial<IContactInformation>
): Promise<IContactInformation | null> => {
  const existing = await ContactInformation.findOne();
  if (!existing) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Contact info not found');
  }

  const result = await ContactInformation.findByIdAndUpdate(
    existing._id,
    payload,
    {
      new: true,
    }
  );
  return result;
};

const getContactInfo = async (): Promise<IContactInformation | null> => {
  const result = await ContactInformation.findOne({});
  return result;
};

export const contactInformationService = {
  createContactInfo,
  updateContactInfo,
  getContactInfo,
};
