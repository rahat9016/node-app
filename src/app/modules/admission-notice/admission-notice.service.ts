import httpStatus from 'http-status';
import mongoose from 'mongoose';
import ApiError from '../../../errors/ApiError';
import { deleteImage } from '../../util/multerConfig';
import { IAdmissionNotice } from './admission-notice.interface';
import { AdmissionNotice } from './admission-notice.model';

const createAdmissionNotice = async (
  payload: IAdmissionNotice
): Promise<IAdmissionNotice> => {
  const result = await AdmissionNotice.create(payload);
  return result;
};

const updateAdmissionNotice = async (
  id: string,
  payload: Partial<IAdmissionNotice>
): Promise<IAdmissionNotice> => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(httpStatus.BAD_REQUEST, 'Invalid Admission Notice ID');
  }

  const existingGallery = await AdmissionNotice.findById(id);
  if (!existingGallery) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Admission notice not found');
  }

  const updateData: any = { $set: {} };

  if (payload.title !== undefined) updateData.$set.title = payload.title;
  if (payload.description !== undefined)
    updateData.$set.description = payload.description;
  if (payload.image !== undefined && payload.image !== '')
    updateData.$set.image = payload.image;
  if (payload.activeStatus !== undefined)
    updateData.$set.activeStatus = payload.activeStatus;
  if (Object.keys(updateData.$set).length === 0) {
    throw new ApiError(httpStatus.BAD_REQUEST, 'No fields to update');
  }

  const updatedAdmissionNotice = await AdmissionNotice.findByIdAndUpdate(
    id,
    updateData,
    {
      new: true,
      runValidators: false,
      omitUndefined: true,
    }
  );

  if (!updatedAdmissionNotice) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Admission notice update failed');
  }

  return updatedAdmissionNotice;
};
const getAdmissionNoticeById = async (
  id: string
): Promise<IAdmissionNotice | null> => {
  const admissionNotice = await AdmissionNotice.findById(id);
  return admissionNotice;
};

const getAllAdmissionNotice = async (
  skip: number,
  limit: number,
  search: string
): Promise<{ data: any[]; total: number }> => {
  const searchQuery = search
    ? {
        $or: [{ title: { $regex: search, $options: 'i' } }],
      }
    : {};

  const query = AdmissionNotice.find(searchQuery)
    .skip(skip)
    .sort({ createdAt: -1 })
    .select('_id title description image activeStatus createdAt updatedAt');

  if (limit > 0) query.limit(limit);

  const [data, total] = await Promise.all([
    query.lean(),
    AdmissionNotice.countDocuments(searchQuery),
  ]);

  return { data, total };
};

const deleteAdmissionNotice = async (id: string): Promise<IAdmissionNotice> => {
  const admissionNotice = await AdmissionNotice.findById(id);
  if (!admissionNotice) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Admission notice not found');
  }

  // Store the image filename before deletion
  const imageFileName = admissionNotice.image;

  // Delete the teacher from database
  const deletedAdmissionNotice = await AdmissionNotice.findByIdAndDelete(id);

  if (!deletedAdmissionNotice) {
    throw new ApiError(httpStatus.NOT_FOUND, 'AdmissionNotice not found');
  }

  // Delete the associated image file after successful database deletion
  if (imageFileName) {
    const imageDeleted = deleteImage(imageFileName);
    if (!imageDeleted) {
      console.warn(
        `Gallery deleted but image file not found: ${imageFileName}`
      );
    }
  }

  return deletedAdmissionNotice;
};

export const AdmissionNoticeService = {
  createAdmissionNotice,
  getAdmissionNoticeById,
  updateAdmissionNotice,
  getAllAdmissionNotice,
  deleteAdmissionNotice,
};
