import { Request, Response } from 'express';
import httpStatus from 'http-status';
import ApiError from '../../../errors/ApiError';
import asyncHandler from '../../../shared/asyncHandler';
import sendResponse from '../../../shared/sendResponse';
import { deleteImage } from '../../util/multerConfig';
import { calculatePaginationOptions } from '../../util/paginationHelper';
import GalleryCategory from '../gallery-category/galleryCategory.model';
import { GalleryService } from './gallery.service';
import {
  createGalleryZodSchema,
  updateGalleryZodSchema,
} from './gallery.validation';
import mongoose from 'mongoose';

const createGallery = asyncHandler(async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      throw new ApiError(httpStatus.BAD_REQUEST, 'Image is required');
    }

    const imageFileName = req.file.filename;

    const parseResult = createGalleryZodSchema.safeParse({
      body: req.body,
    });
    if (!parseResult.success) {
      deleteImage(imageFileName);
      throw parseResult.error;
    }
    let categoryIds: string[] = [];

    if (typeof req.body.category === 'string') {
      categoryIds = req.body.category.split(',').map((id: string) => id.trim());
    } else if (Array.isArray(req.body.category)) {
      categoryIds = req.body.category;
    }

    const categoryIdsObject = categoryIds.map(
      id => new mongoose.Types.ObjectId(id)
    );

    if (categoryIdsObject.length > 0) {
      const validCatIds = await GalleryCategory.find({
        _id: { $in: categoryIdsObject },
      });
      if (validCatIds.length !== categoryIdsObject.length) {
        deleteImage(imageFileName);
        throw new ApiError(
          httpStatus.BAD_REQUEST,
          'Some selected tags do not exist'
        );
      }
    }

    const payload = {
      ...req.body,
      image: imageFileName,
      category: categoryIdsObject,
      activeStatus: req.body.activeStatus ?? true,
    };

    const result = await GalleryService.createGallery(payload);

    const galleryWithUrl = {
      ...result,
      imageUrl: `${req.protocol}://${req.get('host')}/uploads/${result.image}`,
    };

    sendResponse(res, {
      statusCode: httpStatus.CREATED,
      success: true,
      message: 'Gallery created successfully!',
      data: galleryWithUrl,
    });
  } catch (error) {
    if (req.file?.filename) {
      deleteImage(req.file.filename);
    }
    throw error;
  }
  // try {
  //   if (!req.file) {
  //     throw new ApiError(httpStatus.BAD_REQUEST, 'Image is required');
  //   }

  //   const imageFileName = req.file.filename;

  //   const parseResult = createGalleryZodSchema.safeParse({ body: req.body });

  //   if (!parseResult.success) {
  //     deleteImage(imageFileName);
  //     throw parseResult.error;
  //   }

  //   const payload = {
  //     ...req.body,
  //     image: imageFileName,
  //   };

  //   const galleryCategoryExists = await GalleryCategory.findById(
  //     req.body.category
  //   );
  //   if (!galleryCategoryExists) {
  //     deleteImage(imageFileName);
  //     throw new ApiError(
  //       httpStatus.BAD_REQUEST,
  //       'Selected category does not exist'
  //     );
  //   }

  //   const result = await GalleryService.createGallery(payload);

  //   sendResponse(res, {
  //     statusCode: httpStatus.CREATED,
  //     success: true,
  //     message: 'Gallery created successfully!',
  //     data: result,
  //   });
  // } catch (error) {
  //   if (req.file?.filename) {
  //     deleteImage(req.file.filename);
  //   }
  //   throw error;
  // }
});

const updateGallery = asyncHandler(async (req: Request, res: Response) => {
  let newImageFileName: string | undefined;

  try {
    const { id } = req.params;

    const existingGallery = await GalleryService.getGalleryById(id);
    if (!existingGallery) {
      throw new ApiError(httpStatus.NOT_FOUND, 'Gallery not found');
    }

    if (req.file) {
      newImageFileName = req.file.filename;
    }

    const parseResult = updateGalleryZodSchema.safeParse({ body: req.body });
    if (!parseResult.success) {
      if (newImageFileName) deleteImage(newImageFileName);
      throw parseResult.error;
    }

    const payload = { ...req.body };

    if (newImageFileName) {
      payload.image = newImageFileName;
    }

    const result = await GalleryService.updateGallery(id, payload);

    if (newImageFileName && existingGallery.image) {
      deleteImage(existingGallery.image);
    }

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'Gallery updated successfully!',
      data: result,
    });
  } catch (error) {
    if (newImageFileName) {
      deleteImage(newImageFileName);
    }
    throw error;
  }
});

const galleryList = asyncHandler(async (req: Request, res: Response) => {
  const current_page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = (current_page - 1) * limit;
  const search = (req.query.search as string) || '';

  const result = await GalleryService.getAllGallery(skip, limit, search);

  const data = result.data.map(gallery => ({
    ...gallery,
    image: gallery.image
      ? `${req.protocol}://${req.get('host')}/uploads/${gallery.image}`
      : null,
  }));

  const { total_page, previous_page, next_page } = calculatePaginationOptions({
    current_page,
    limit,
    total: result?.total,
  });

  const meta = {
    current_page,
    limit,
    total_page,
    previous_page,
    next_page,
    total_data: result?.total,
  };

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Gallery fetched successfully!',
    data: data,
    meta,
  });
});

const getGalleryByCategory = asyncHandler(
  async (req: Request, res: Response) => {
    const filters = {
      search: req.query.search as string,
      department: req.query.department as string,
      activeStatus:
        req.query.activeStatus !== undefined
          ? req.query.activeStatus === 'true'
          : undefined,
    };
    const baseUrl = `${req.protocol}://${req.get('host')}`;
    const result = await GalleryService.getGalleriesByCategory(
      filters,
      baseUrl
    );

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'Galleries by category tree fetched successfully!',
      data: result,
    });
  }
);

const deleteGallery = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;

  const result = await GalleryService.deleteGallery(id);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Gallery deleted successfully!',
    data: result,
  });
});

export const GalleryController = {
  createGallery,
  updateGallery,
  galleryList,
  getGalleryByCategory,
  deleteGallery,
};
