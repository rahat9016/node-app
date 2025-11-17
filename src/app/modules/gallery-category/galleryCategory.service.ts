import httpStatus from 'http-status';
import ApiError from '../../../errors/ApiError';
import { IGalleryCategory } from './galleryCategory.interface';
import GalleryCategory from './galleryCategory.model';

const galleryCategoryCreate = async (
  payload: IGalleryCategory
): Promise<IGalleryCategory | null> => {
  const result = await GalleryCategory.create(payload);
  return result;
};

const galleryCategoryUpdate = async (
  id: string | number,
  payload: IGalleryCategory
): Promise<IGalleryCategory | null> => {
  const updatedGalleryCategory = await GalleryCategory.findByIdAndUpdate(
    id,
    { $set: payload },
    {
      new: true,
      runValidators: true,
    }
  ).select('_id name activeStatus createdAt updatedAt');
  return updatedGalleryCategory;
};

const getAllGalleryCategory = async (
  skip: number,
  limit: number,
  search: string
): Promise<{ data: IGalleryCategory[]; total: number }> => {
  const searchQuery = search
    ? {
        $or: [{ name: { $regex: search, $options: 'i' } }],
      }
    : {};

  const query = GalleryCategory.find(searchQuery)
    .skip(skip)
    .sort({ createdAt: -1 })
    .select('_id name activeStatus createdAt updatedAt');

  if (limit > 0) query.limit(limit);

  const [data, total] = await Promise.all([
    query.lean(),
    GalleryCategory.countDocuments(searchQuery),
  ]);

  return { data, total };
};

const galleryCategoryDelete = async (
  id: string
): Promise<IGalleryCategory | null> => {
  const galleryCategory = await GalleryCategory.findByIdAndDelete(id);

  if (!galleryCategory) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Category not found');
  }
  return galleryCategory;
};
const galleryCategoryFindById = async (
  id: string
): Promise<IGalleryCategory | null> => {
  const galleryCategoryById = await GalleryCategory.findById(id);

  if (!galleryCategoryById) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Category not found');
  }
  return galleryCategoryById;
};
export const galleryCategoryService = {
  galleryCategoryCreate,
  galleryCategoryUpdate,
  getAllGalleryCategory,
  galleryCategoryDelete,
  galleryCategoryFindById,
};
