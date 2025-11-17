import { Request, Response } from 'express';
import httpStatus from 'http-status';
import ApiError from '../../../errors/ApiError';
import asyncHandler from '../../../shared/asyncHandler';
import sendResponse from '../../../shared/sendResponse';
import { deleteImage } from '../../util/multerConfig';
import { calculatePaginationOptions } from '../../util/paginationHelper';
import { MediaSectionService } from './mediaSection.service';
import { createMediaSectionZodSchema } from './mediaSection.validation';

export const createMediaSection = asyncHandler(
  async (req: Request, res: Response) => {
    try {
      if (!req.file) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'Media image is required');
      }

      const imageFileName = req.file.filename;

      // Validate request body using Zod
      const parseResult = createMediaSectionZodSchema.safeParse({
        body: req.body,
      });
      if (!parseResult.success) {
        deleteImage(imageFileName);
        throw parseResult.error;
      }

      const result = await MediaSectionService.createMediaSection(
        req.file,
        req.body.sectionType
      );

      const mediaWithUrl = {
        ...result,
        imageUrl: `${req.protocol}://${req.get('host')}/uploads/${
          result.image
        }`,
      };

      sendResponse(res, {
        statusCode: httpStatus.CREATED,
        success: true,
        message: 'Media uploaded successfully!',
        data: mediaWithUrl,
      });
    } catch (error) {
      if (req.file?.filename) {
        deleteImage(req.file.filename);
      }
      throw error;
    }
  }
);

const getAllMediaSections = asyncHandler(
  async (req: Request, res: Response) => {
    const pagination = req.query.pagination !== 'false'; // default true
    const current_page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = (current_page - 1) * limit;
    const sectionType = (req.query.sectionType as string) || '';

    const result = await MediaSectionService.getAllMediaSections(
      pagination ? skip : 0,
      pagination ? limit : 0,
      sectionType
    );

    let meta = undefined;
    if (pagination) {
      const { total_page, previous_page, next_page } =
        calculatePaginationOptions({
          current_page,
          limit,
          total: result?.total,
        });
      meta = {
        current_page,
        limit,
        total_page,
        previous_page,
        next_page,
        total_data: result?.total,
      };
    }

    const mediaSectionWithUrls = result.data.map(media => ({
      ...media,
      imageUrl: `${req.protocol}://${req.get('host')}/uploads/${media.image}`,
    }));

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'Media fetched successfully!',
      data: mediaSectionWithUrls,
      meta,
    });
  }
);

const getMediaSectionById = asyncHandler(
  async (req: Request, res: Response) => {
    const { id } = req.params;

    const result = await MediaSectionService.getMediaSectionById(id);

    const mediaWithUrl = {
      ...result,
      imageUrl: `${req.protocol}://${req.get('host')}/uploads/${result.image}`,
    };

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'Media fetched successfully!',
      data: mediaWithUrl,
    });
  }
);

const deleteMediaSection = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;

  const result = await MediaSectionService.deleteMediaSection(id);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Media deleted successfully!',
    data: result,
  });
});

export const MediaSectionController = {
  createMediaSection,
  getAllMediaSections,
  getMediaSectionById,
  deleteMediaSection,
};
