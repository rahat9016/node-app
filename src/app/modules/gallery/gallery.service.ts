import httpStatus from 'http-status';
import mongoose from 'mongoose';
import ApiError from '../../../errors/ApiError';
import { deleteImage } from '../../util/multerConfig';
import GalleryCategory from '../gallery-category/galleryCategory.model';
import { IGallery } from './gallery.interface';
import { Gallery } from './gallery.model';

const createGallery = async (payload: IGallery): Promise<IGallery> => {
  const result = await Gallery.create(payload);
  return result;
};

// const updateGallery = async (
//   id: string,
//   payload: Partial<IGallery>
// ): Promise<IGallery> => {
//   if (!mongoose.Types.ObjectId.isValid(id)) {
//     throw new ApiError(httpStatus.BAD_REQUEST, 'Invalid gallery ID');
//   }

//   const existingGallery = await Gallery.findById(id);
//   if (!existingGallery) {
//     throw new ApiError(httpStatus.NOT_FOUND, 'Gallery not found');
//   }

//   let categoryIdsObject: mongoose.Types.ObjectId[] | undefined;

//   if (payload.category !== undefined && payload.category !== null) {
//     let categoryIds: string[] = [];

//     if (typeof payload.category === 'string') {
//       categoryIds = payload.category
//         .toString()
//         .split(',')
//         .map((id: string) => id.trim())
//         .filter((id: string) => id !== '');
//     } else if (Array.isArray(payload.category)) {
//       categoryIds = payload.category
//         .map(id => id.toString().trim())
//         .filter(id => id !== '');
//     } else {
//       throw new ApiError(httpStatus.BAD_REQUEST, 'Invalid category format');
//     }

//     if (categoryIds.length === 0) {
//       categoryIdsObject = [];
//     } else {
//       const safeCategoryIds = categoryIds
//         .map(id =>
//           mongoose.Types.ObjectId.isValid(id)
//             ? new mongoose.Types.ObjectId(id)
//             : null
//         )
//         .filter(id => id !== null) as mongoose.Types.ObjectId[];

//       if (safeCategoryIds.length !== categoryIds.length) {
//         throw new ApiError(
//           httpStatus.BAD_REQUEST,
//           'Some category IDs are invalid'
//         );
//       }

//       const validCategories = await GalleryCategory.find({
//         _id: { $in: safeCategoryIds },
//       });

//       if (validCategories.length !== safeCategoryIds.length) {
//         throw new ApiError(
//           httpStatus.BAD_REQUEST,
//           'Some selected categories do not exist'
//         );
//       }

//       categoryIdsObject = safeCategoryIds;
//     }
//   }

//   const updateData: any = { $set: {} };

//   if (payload.title !== undefined) updateData.$set.title = payload.title;
//   if (payload.description !== undefined)
//     updateData.$set.description = payload.description;
//   if (payload.image !== undefined) updateData.$set.image = payload.image;
//   if (payload.activeStatus !== undefined)
//     updateData.$set.activeStatus = payload.activeStatus;
//   if (categoryIdsObject !== undefined)
//     updateData.$set.category = categoryIdsObject;

//   if (Object.keys(updateData.$set).length === 0) {
//     throw new ApiError(httpStatus.BAD_REQUEST, 'No fields to update');
//   }

//   const updatedGallery = await Gallery.findByIdAndUpdate( id,
//     { $set: payload },
//     {
//       new: true,
//       runValidators: false,
//       omitUndefined: true
//     });

//   if (!updatedGallery) {
//     throw new ApiError(httpStatus.NOT_FOUND, 'Gallery update failed');
//   }

//   return updatedGallery;
// };
const updateGallery = async (
  id: string,
  payload: Partial<IGallery>
): Promise<IGallery> => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(httpStatus.BAD_REQUEST, 'Invalid gallery ID');
  }

  const existingGallery = await Gallery.findById(id);
  if (!existingGallery) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Gallery not found');
  }

  let categoryIdsObject: mongoose.Types.ObjectId[] | undefined;

  if (payload.category !== undefined && payload.category !== null) {
    let categoryIds: string[] = [];

    if (typeof payload.category === 'string') {
      categoryIds = payload.category.split(',').map(id => id.trim()).filter(Boolean);
    } else if (Array.isArray(payload.category)) {
      categoryIds = payload.category.map(id => id.toString().trim()).filter(Boolean);
    } else {
      throw new ApiError(httpStatus.BAD_REQUEST, 'Invalid category format');
    }

    if (categoryIds.length === 0) {
      categoryIdsObject = [];
    } else {
      const safeCategoryIds = categoryIds
        .map(id => mongoose.Types.ObjectId.isValid(id) ? new mongoose.Types.ObjectId(id) : null)
        .filter(Boolean) as mongoose.Types.ObjectId[];

      if (safeCategoryIds.length !== categoryIds.length) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'Some category IDs are invalid');
      }

      const validCategories = await GalleryCategory.find({ _id: { $in: safeCategoryIds } });

      if (validCategories.length !== safeCategoryIds.length) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'Some selected categories do not exist');
      }

      categoryIdsObject = safeCategoryIds;
    }
  }

  const updateData: any = { $set: {} };

  if (payload.title !== undefined) updateData.$set.title = payload.title;
  if (payload.description !== undefined) updateData.$set.description = payload.description;
  if (payload.image !== undefined && payload.image !== '') updateData.$set.image = payload.image; // Only update if new file arrives
  if (payload.activeStatus !== undefined) updateData.$set.activeStatus = payload.activeStatus;
  if (categoryIdsObject !== undefined) updateData.$set.category = categoryIdsObject;

  if (Object.keys(updateData.$set).length === 0) {
    throw new ApiError(httpStatus.BAD_REQUEST, 'No fields to update');
  }

  const updatedGallery = await Gallery.findByIdAndUpdate(
    id,
    updateData,
    {
      new: true,
      runValidators: false,
      omitUndefined: true
    }
  );

  if (!updatedGallery) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Gallery update failed');
  }

  return updatedGallery;
};
const getGalleryById = async (id: string): Promise<IGallery | null> => {
  const gallery = await Gallery.findById(id);
  return gallery;
};

const getAllGallery = async (
  skip: number,
  limit: number,
  search: string
): Promise<{ data: any[]; total: number }> => {
  const searchQuery = search
    ? {
        $or: [{ title: { $regex: search, $options: 'i' } }],
      }
    : {};

  const query = Gallery.find(searchQuery)
    .populate('category', 'name _id')
    .skip(skip)
    .sort({ createdAt: -1 })
    .select(
      '_id title description image activeStatus category createdAt updatedAt'
    );

  if (limit > 0) query.limit(limit);

  const [data, total] = await Promise.all([
    query.lean(),
    Gallery.countDocuments(searchQuery),
  ]);

  return { data, total };
};

const getGalleriesByCategory = async (
  filters: {
    search?: string;
    category?: string;
    activeStatus?: boolean;
  },
  baseUrl: string
): Promise<any[]> => {
  const { search, category, activeStatus } = filters;

  // Category filter
  const categoryQuery: any = {};
  if (category) {
    categoryQuery._id = category;
  }
  if (activeStatus !== undefined) {
    categoryQuery.activeStatus = activeStatus;
  }

  // Gallery filter
  const galleryQuery: any = {};
  if (search) {
    galleryQuery.$or = [{ title: { $regex: search, $options: 'i' } }];
  }
  if (activeStatus !== undefined) {
    galleryQuery.activeStatus = activeStatus;
  }

  const categories = await GalleryCategory.find(categoryQuery)
    .select('_id name description activeStatus createdAt')
    .sort({ name: 1 })
    .lean();

  const galleries = await Gallery.find(galleryQuery)
    .populate('category', 'name _id')
    .select('_id title description image activeStatus category')
    .sort({ title: 1 })
    .lean();

  const galleryByCategory = new Map();

  galleries.forEach(item => {
    if (Array.isArray(item.category)) {
      item.category.forEach(cat => {
        const catId =
          typeof cat === 'object' && '_id' in cat && cat._id
            ? cat._id.toString()
            : cat.toString();

        if (!galleryByCategory.has(catId)) {
          galleryByCategory.set(catId, []);
        }

        galleryByCategory.get(catId)?.push({
          _id: item._id,
          name: item.title,
          description: item.description,
          activeStatus: item.activeStatus,
          imageUrl: item.image ? `${baseUrl}/uploads/${item.image}` : null,
        });
      });
    }
  });

  // Build final response structure
  const categoryTree = categories.map(cat => {
    const items = galleryByCategory.get(cat._id.toString()) || [];

    return {
      _id: cat._id,
      name: cat.name,
      description: cat.description,
      activeStatus: cat.activeStatus,
      createdAt: cat.createdAt,
      galleries: items,
      galleryCount: items.length,
    };
  });

  return categoryTree;
};

const deleteGallery = async (id: string): Promise<IGallery> => {
  const gallery = await Gallery.findById(id);
  if (!gallery) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Gallery not found');
  }

  // Store the image filename before deletion
  const imageFileName = gallery.image;

  // Delete the teacher from database
  const deletedGallery = await Gallery.findByIdAndDelete(id);

  if (!deletedGallery) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Teacher not found');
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

  return deletedGallery;
};

export const GalleryService = {
  createGallery,
  getGalleryById,
  updateGallery,
  getAllGallery,
  getGalleriesByCategory,
  deleteGallery,
};
