import httpStatus from 'http-status';
import ApiError from '../../../errors/ApiError';
import { deleteImage } from '../../util/multerConfig';
import { IMediaSection } from './mediaSection.interface';
import { MediaSection } from './mediaSection.model';

const createMediaSection = async (file: any, sectionType: string): Promise<IMediaSection> => {
  const mediaSectionData = {
    image: file.filename,
    originalName: file.originalname,
    size: file.size,
    mimetype: file.mimetype,
    sectionType: sectionType,
  };

  const mediaSection = await MediaSection.create(mediaSectionData);
  return mediaSection;
};

const getAllMediaSections = async (
  skip: number,
  limit: number,
  sectionType?: string
): Promise<{ data: any[]; total: number }> => {
  const filterQuery: any = {};

  if (sectionType) {
    filterQuery.sectionType = sectionType;
  }

  const query = MediaSection.find(filterQuery)
    .skip(skip)
    .sort({ createdAt: -1 })
    .select('_id image size mimetype sectionType createdAt updatedAt');

  if (limit > 0) query.limit(limit);

  const [data, total] = await Promise.all([
    query.lean(),
    MediaSection.countDocuments(filterQuery),
  ]);

  return { data, total };
};


const getMediaSectionById = async (id: string): Promise<IMediaSection> => {
  const mediaSection = await MediaSection.findById(id);
  if (!mediaSection) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Media not found');
  }
  return mediaSection;
};

const deleteMediaSection = async (id: string): Promise<IMediaSection> => {
  const mediaSection = await MediaSection.findById(id);
  if (!mediaSection) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Media not found');
  }

  const imageFileName = mediaSection.image;
  const deletedMediaSection = await MediaSection.findByIdAndDelete(id);
  
  if (!deletedMediaSection) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Media not found after initial find');
  }

  // Delete the image file using the same deleteImage function
  if (imageFileName) {
    const imageDeleted = deleteImage(imageFileName);
    if (!imageDeleted) {
      console.warn(`Media deleted but image file not found: ${imageFileName}`);
    }
  }

  return deletedMediaSection;
};

export const MediaSectionService = {
  createMediaSection,
  getAllMediaSections,
  getMediaSectionById,
  deleteMediaSection,
};