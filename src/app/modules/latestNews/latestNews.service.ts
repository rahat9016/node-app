/* eslint-disable no-unused-vars */

import { ILatestNews, PaginationUser } from './latestNews.interface';
import { LatestNews } from './latestNews.model';

const createLatestNews = async (
  payload: ILatestNews
): Promise<ILatestNews | null> => {
  const result = await LatestNews.create({ name: payload });
  return result;
};

const getAllLatestNews = async (
  skip: number,
  limit: number,
  search: string
): Promise<PaginationUser | null> => {
  const searchQuery = search
    ? {
        $or: [{ name: { $regex: search, $options: 'i' } }],
      }
    : {};

  const result = await LatestNews.find(searchQuery)
    .skip(skip)
    .limit(limit)
    .lean()
    .sort({ createdAt: -1 })
    .select('_id name activeStatus createdAt updatedAt');
  const total = await LatestNews.countDocuments();
  return { data: result, total };
};

const getLatestNewsById = async (id: string) => {
  const result = await LatestNews.findById(id).select('_id name activeStatus');
  return result;
};

const updateLatestNews = async (
  id: string,
  payload: ILatestNews
): Promise<ILatestNews | null> => {
  return LatestNews.findByIdAndUpdate(
    id,
    { $set: payload },
    { new: true, runValidators: true }
  ).select('_id name activeStatus');
};

const deleteLatestNews = async (id: string): Promise<ILatestNews | null> => {
  const deletedNews = await LatestNews.findByIdAndDelete(id).select(
    '_id name activeStatus'
  );
  return deletedNews;
};

export const LatestNewsService = {
  createLatestNews,
  getAllLatestNews,
  getLatestNewsById,
  updateLatestNews,
  deleteLatestNews
};
