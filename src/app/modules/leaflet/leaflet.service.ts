import httpStatus from 'http-status';
import { Leaflet } from './leaflet.model';
import { ILeaflet } from './leaflet.interface';
import ApiError from '../../../errors/ApiError';
import { deleteImage } from '../../util/multerConfig';

const createLeaflet = async (file: any): Promise<ILeaflet> => {
  const leafletData = {
    image: file.filename,
    originalName: file.originalname,
    size: file.size,
    mimetype: file.mimetype,
  };

  const leaflet = await Leaflet.create(leafletData);
  return leaflet;
};

const getAllLeaflets = async (
  skip: number,
  limit: number
): Promise<{ data: any[]; total: number }> => {
  const query = Leaflet.find()
    .skip(skip)
    .sort({ createdAt: -1 })
    .select('_id image originalName size mimetype activeStatus createdAt');

  if (limit > 0) query.limit(limit);

  const [data, total] = await Promise.all([
    query.lean(),
    Leaflet.countDocuments(),
  ]);

  return { data, total };
};

const getLeafletById = async (id: string): Promise<ILeaflet> => {
  const leaflet = await Leaflet.findById(id);
  if (!leaflet) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Leaflet not found');
  }
  return leaflet;
};

const deleteLeaflet = async (id: string): Promise<ILeaflet> => {
  const leaflet = await Leaflet.findById(id);
  if (!leaflet) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Leaflet not found');
  }

  const imageFileName = leaflet.image;
  const deletedLeaflet = await Leaflet.findByIdAndDelete(id);
  
  if (!deletedLeaflet) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Leaflet not found after initial find');
  }

  // Delete the image file using the same deleteImage function
  if (imageFileName) {
    const imageDeleted = deleteImage(imageFileName);
    if (!imageDeleted) {
      console.warn(`Leaflet deleted but image file not found: ${imageFileName}`);
    }
  }

  return deletedLeaflet;
};

export const LeafletService = {
  createLeaflet,
  getAllLeaflets,
  getLeafletById,
  deleteLeaflet,
};