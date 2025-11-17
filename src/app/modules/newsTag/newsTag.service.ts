import { INewsTag } from './newsTag.interface';
import { NewsTag } from './newsTag.model';

const newsTagCreate = async (payload: INewsTag): Promise<INewsTag> => {
  const tag = new NewsTag(payload);
  return await tag.save();
};

export const getAllNewsTags = async (
  skip: number,
  limit: number,
  search: string
): Promise<{ data: INewsTag[]; total: number }> => {
  const searchQuery = search
    ? { name: { $regex: search, $options: 'i' } }
    : {};

  const query = NewsTag.find(searchQuery)
    .skip(skip)
    .sort({ createdAt: -1 })
    .select('_id name activeStatus createdAt updatedAt');

  if (limit > 0) query.limit(limit);

  const [data, total] = await Promise.all([
    query.lean(),
    NewsTag.countDocuments(searchQuery),
  ]);

  return { data, total };
};


const getNewsTagById = async (id: string): Promise<INewsTag | null> => {
  return await NewsTag.findById(id).lean();
};

const updateNewsTagById = async (
  id: string,
  payload: Partial<INewsTag>
): Promise<INewsTag | null> => {
  return await NewsTag.findByIdAndUpdate(id, payload, { new: true });
};

const deleteNewsTagById = async (id: string): Promise<INewsTag | null> => {
  return await NewsTag.findByIdAndDelete(id);
};

export const NewsTagService = {
  newsTagCreate,
  getAllNewsTags,
  getNewsTagById,
  updateNewsTagById,
  deleteNewsTagById,
};
