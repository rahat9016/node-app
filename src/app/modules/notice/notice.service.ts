import httpStatus from 'http-status';
import ApiError from '../../../errors/ApiError';
import { INotice } from './notice.interface';
import Notice from './notice.model';

const noticeCreate = async (
  payload: INotice
): Promise<INotice | null> => {
  const result = await Notice.create(payload);
  return result;
};


const noticeUpdate = async (
  id: string | number,
  payload: INotice
): Promise<INotice | null> => {
  const updatedNotice = await Notice.findByIdAndUpdate(id, { $set: payload }, {
    new: true,
    runValidators: true,
  }).select('_id name noticeType activeStatus createdAt updatedAt');
  return updatedNotice;
};

const getAllNotice = async (
  skip: number,
  limit: number,
  search: string,
  noticeType?: string
): Promise<{ data: INotice[]; total: number }> => {
  const searchQuery: any = {};

  if (search) {
    searchQuery.$or = [{ name: { $regex: search, $options: 'i' } }];
  }

  if (noticeType) {
    searchQuery.noticeType = noticeType;
  }

  const query = Notice.find(searchQuery)
    .skip(skip)
    .sort({ createdAt: -1 })
    .select('_id name noticeType activeStatus createdAt updatedAt');

  if (limit > 0) query.limit(limit);

  const [data, total] = await Promise.all([
    query.lean(),
    Notice.countDocuments(searchQuery),
  ]);

  return { data, total };
};


const noticeDelete = async (id: string): Promise<INotice | null> => {
  const deletedNotice = await Notice.findByIdAndDelete(id);

  if (!deletedNotice) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Notice not found');
  }
  return deletedNotice;
};
const noticeFindById = async (id: string): Promise<INotice | null> => {
  const noticeById = await Notice.findById(id);

  if (!noticeById) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Notice not found');
  }
  return noticeById;
};
export const noticeService = {
  noticeCreate,
  noticeUpdate,
  getAllNotice,
  noticeDelete,
  noticeFindById
};
