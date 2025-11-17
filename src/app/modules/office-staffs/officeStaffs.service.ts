import httpStatus from 'http-status';
import mongoose from 'mongoose';
import ApiError from '../../../errors/ApiError';
import { deleteImage } from '../../util/multerConfig';
import { IOfficeStaffs } from './officeStaffs.interface';
import { OfficeStaff, } from './officeStaffs.model';

export const createOfficeStaff = async (payload: IOfficeStaffs): Promise<IOfficeStaffs> => {
  const result = await OfficeStaff.create(payload);
  return result;
};


const getAllOfficeStaffs = async (
  skip: number,
  limit: number,
  search: string,
  activeStatus: boolean | undefined,
  baseUrl: string
): Promise<{ data: any[]; total: number }> => {
  
  const searchQuery: any = search
    ? {
        $or: [
          { title: { $regex: search, $options: 'i' } },
          { designation: { $regex: search, $options: 'i' } },
        ],
      }
    : {};

  // Apply activeStatus filter only if provided
  if (activeStatus !== undefined) {
    searchQuery.activeStatus = activeStatus;
  }

  // Fetch notices
  const query = OfficeStaff.find(searchQuery)
    .skip(skip)
    .sort({ createdAt: -1 })
    .select('_id name designation image activeStatus createdAt updatedAt');

  if (limit > 0) query.limit(limit);

  const [data, total] = await Promise.all([
    query.lean(),
    OfficeStaff.countDocuments(searchQuery),
  ]);

  // Add full image URL
  const formattedData = data.map((item) => ({
    ...item,
    image: item.image ? `${baseUrl}/uploads/${item.image}` : null,
  }));

  return { data: formattedData, total };
};

const deleteOfficeStaffs = async (id: string) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(httpStatus.BAD_REQUEST, "Invalid office staffs ID");
  }

  const officeStaff = await OfficeStaff.findById(id);

  if (!officeStaff) {
    throw new ApiError(httpStatus.NOT_FOUND, "Office staffs not found");
  }

  if (officeStaff.image) {
    deleteImage(officeStaff.image);
  }

  await OfficeStaff.findByIdAndDelete(id);

  return { message: "Office staffs successfully!" };
};

const getOfficeStaffById = async (id: string, baseUrl: string) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(httpStatus.BAD_REQUEST, "Invalid office staffs ID");
  }

  const officeStaff = await OfficeStaff.findById(id)
    .select("_id name designation image activeStatus createdAt updatedAt")
    .lean();

  if (!officeStaff) {
    throw new ApiError(httpStatus.NOT_FOUND, "Office staffs not found");
  }

  // Add full image URL
  return {
    ...officeStaff,
    imageUrl: officeStaff.image ? `${baseUrl}/uploads/${officeStaff.image}` : null,
  };
};

export const updateOfficeStaff = async (
  id: string,
  payload: Partial<IOfficeStaffs>
): Promise<IOfficeStaffs> => {
  const updatedNotice = await OfficeStaff.findByIdAndUpdate(
    id,
    { $set: payload },
    {
      new: true,
      runValidators: false,
    }
  ).lean();

  if (!updatedNotice) {
    throw new ApiError(httpStatus.NOT_FOUND, "Office Staff not found");
  }

  return updatedNotice as IOfficeStaffs;
};

export const OfficeStaffService = {
  createOfficeStaff,
  getAllOfficeStaffs,
  deleteOfficeStaffs,
  getOfficeStaffById,
  updateOfficeStaff
};
