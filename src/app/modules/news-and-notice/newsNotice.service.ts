import httpStatus from 'http-status';
import mongoose from 'mongoose';
import ApiError from '../../../errors/ApiError';
import { deleteImage } from '../../util/multerConfig';
import { INewsNotice } from './newsNotice.interface';
import { NewsNotice, } from './newsNotice.model';

export const createNewsNotice = async (payload: INewsNotice): Promise<INewsNotice> => {
  const result = await NewsNotice.create(payload);
  return result;
};


const getAllNewsNotices = async (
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
          { description: { $regex: search, $options: 'i' } },
        ],
      }
    : {};

  // Apply activeStatus filter only if provided
  if (activeStatus !== undefined) {
    searchQuery.activeStatus = activeStatus;
  }

  // Fetch notices
  const query = NewsNotice.find(searchQuery)
    .populate('newsTags', 'name _id')
    .skip(skip)
    .sort({ createdAt: -1 })
    .select('_id title description image activeStatus newsTags createdAt updatedAt');

  if (limit > 0) query.limit(limit);

  const [data, total] = await Promise.all([
    query.lean(),
    NewsNotice.countDocuments(searchQuery),
  ]);

  // Add full image URL
  const formattedData = data.map((item) => ({
    ...item,
    image: item.image ? `${baseUrl}/uploads/${item.image}` : null,
  }));

  return { data: formattedData, total };
};

const deleteNewsNotice = async (id: string) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(httpStatus.BAD_REQUEST, "Invalid notice ID");
  }

  const notice = await NewsNotice.findById(id);

  if (!notice) {
    throw new ApiError(httpStatus.NOT_FOUND, "News notice not found");
  }

  if (notice.image) {
    deleteImage(notice.image);
  }

  await NewsNotice.findByIdAndDelete(id);

  return { message: "News notice deleted successfully!" };
};

const getNewsNoticeById = async (id: string, baseUrl: string) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(httpStatus.BAD_REQUEST, "Invalid notice ID");
  }

  const notice = await NewsNotice.findById(id)
    .populate("newsTags", "name _id")
    .select("_id title description image newsTags activeStatus createdAt updatedAt")
    .lean();

  if (!notice) {
    throw new ApiError(httpStatus.NOT_FOUND, "News notice not found");
  }

  // Add full image URL
  return {
    ...notice,
    imageUrl: notice.image ? `${baseUrl}/uploads/${notice.image}` : null,
  };
};

export const updateNewsNotice = async (
  id: string,
  payload: Partial<INewsNotice>
): Promise<INewsNotice> => {
  const updatedNotice = await NewsNotice.findByIdAndUpdate(
    id,
    { $set: payload },
    {
      new: true,
      runValidators: false,
    }
  ).lean();

  if (!updatedNotice) {
    throw new ApiError(httpStatus.NOT_FOUND, "News notice not found");
  }

  return updatedNotice as INewsNotice;
};

export const NewsNoticeService = {
  createNewsNotice,
  getAllNewsNotices,
  deleteNewsNotice,
  getNewsNoticeById,
  updateNewsNotice
};
