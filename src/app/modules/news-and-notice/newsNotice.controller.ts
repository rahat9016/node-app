import { Request, Response } from 'express';
import httpStatus from 'http-status';
import mongoose from 'mongoose';
import ApiError from '../../../errors/ApiError';
import asyncHandler from '../../../shared/asyncHandler';
import sendResponse from '../../../shared/sendResponse';
import { deleteImage } from '../../util/multerConfig';
import { calculatePaginationOptions } from '../../util/paginationHelper';
import { NewsTag } from '../newsTag/newsTag.model';
import { INewsNotice } from './newsNotice.interface';
import { NewsNotice } from './newsNotice.model';
import { NewsNoticeService } from './newsNotice.service';
import {
  createNewsNoticeZodSchema,
  updateNewsNoticeZodSchema,
} from './newsNotice.validation';

export const createOfficeStaff = asyncHandler(
  async (req: Request, res: Response) => {
    try {
      if (!req.file) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'Image is required');
      }

      const imageFileName = req.file.filename;

      const parseResult = createNewsNoticeZodSchema.safeParse({
        body: req.body,
      });
      if (!parseResult.success) {
        deleteImage(imageFileName);
        throw parseResult.error;
      }
      let tagIds: string[] = [];

      if (typeof req.body.newsTags === 'string') {
        tagIds = req.body.newsTags.split(',').map((id: string) => id.trim());
      } else if (Array.isArray(req.body.newsTags)) {
        tagIds = req.body.newsTags;
      }

      const tagIdsObject = tagIds.map(id => new mongoose.Types.ObjectId(id));

      if (tagIdsObject.length > 0) {
        const validTags = await NewsTag.find({ _id: { $in: tagIdsObject } });
        if (validTags.length !== tagIdsObject.length) {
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
        newsTags: tagIdsObject,
        activeStatus: req.body.activeStatus ?? true,
      };

      const result = await NewsNoticeService.createNewsNotice(payload);

      const noticeWithUrl = {
        ...result,
        imageUrl: `${req.protocol}://${req.get('host')}/uploads/${
          result.image
        }`,
      };

      sendResponse(res, {
        statusCode: httpStatus.CREATED,
        success: true,
        message: 'News notice created successfully!',
        data: noticeWithUrl,
      });
    } catch (error) {
      if (req.file?.filename) {
        deleteImage(req.file.filename);
      }
      throw error;
    }
  }
);

export const updateNewsNotice = asyncHandler(
  async (req: Request, res: Response) => {
    const { id } = req.params;

    // Validate notice ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new ApiError(httpStatus.BAD_REQUEST, "Invalid news notice ID");
    }

    const existingNotice = await NewsNotice.findById(id);
    if (!existingNotice) {
      throw new ApiError(httpStatus.NOT_FOUND, "News notice not found");
    }

    // Validate request body
    const parseResult = updateNewsNoticeZodSchema.safeParse({ body: req.body });
    if (!parseResult.success) {
      if (req.file?.filename) deleteImage(req.file.filename);
      throw parseResult.error;
    }

    let newImageFileName: string | undefined;
    if (req.file) {
      newImageFileName = req.file.filename;
    }

    // Helper: safely convert to ObjectId
    // const toObjectIdSafe = (id: any): mongoose.Types.ObjectId | null => {
    //   if (!id) return null;
    //   if (id instanceof mongoose.Types.ObjectId) return id;
    //   if (typeof id === "string" && mongoose.Types.ObjectId.isValid(id)) {
    //     return new mongoose.Types.ObjectId(id);
    //   }
    //   return null;
    // };

    // Handle newsTags
    let tagIdsObject: mongoose.Types.ObjectId[] | undefined;

    if (req.body.newsTags !== undefined) {
      let tagIds: string[] = [];

      if (typeof req.body.newsTags === "string") {
        tagIds = req.body.newsTags
          .split(",")
          .map((id: string) => id.trim())
          .filter((id: string) => id !== "");
      } else if (Array.isArray(req.body.newsTags)) {
        tagIds = req.body.newsTags.filter((id: string) => id && id.trim() !== "");
      }

      if (tagIds.length === 0) {
        // Clear all tags
        tagIdsObject = [];
      } else {
        const safeTagIds = tagIds
          .map((id) =>
            mongoose.Types.ObjectId.isValid(id)
              ? new mongoose.Types.ObjectId(id)
              : null
          )
          .filter((t) => t !== null) as mongoose.Types.ObjectId[];

        if (safeTagIds.length !== tagIds.length) {
          if (req.file?.filename) deleteImage(req.file.filename);
          throw new ApiError(httpStatus.BAD_REQUEST, "Some tag IDs are invalid");
        }

        // Validate tags exist in DB
        const validTags = await NewsTag.find({ _id: { $in: safeTagIds } });
        if (validTags.length !== safeTagIds.length) {
          if (req.file?.filename) deleteImage(req.file.filename);
          throw new ApiError(
            httpStatus.BAD_REQUEST,
            "Some selected tags do not exist"
          );
        }

        tagIdsObject = safeTagIds;
      }
    }

    // Build payload only with fields sent
    const payload: Partial<INewsNotice> = {};
    if (req.body.title !== undefined) payload.title = req.body.title;
    if (req.body.description !== undefined) payload.description = req.body.description;
    if (req.body.activeStatus !== undefined) payload.activeStatus = req.body.activeStatus;
    if (tagIdsObject !== undefined) payload.newsTags = tagIdsObject;
    if (newImageFileName) payload.image = newImageFileName;

    // Update the notice
    const updatedNotice = await NewsNoticeService.updateNewsNotice(id, payload);

    // Delete old image if replaced
    if (newImageFileName && existingNotice.image) {
      deleteImage(existingNotice.image);
    }

    const baseUrl = `${req.protocol}://${req.get("host")}`;
    const noticeWithUrl = {
      ...updatedNotice,
      imageUrl: updatedNotice.image
        ? `${baseUrl}/uploads/${updatedNotice.image}`
        : null,
    };

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "News notice updated successfully!",
      data: noticeWithUrl,
    });
  }
);


export const getNewsNoticeList = asyncHandler(
  async (req: Request, res: Response) => {
    const current_page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = (current_page - 1) * limit;
    const search = (req.query.search as string) || '';
    const activeStatus =
      req.query.activeStatus !== undefined
        ? req.query.activeStatus === 'true'
        : undefined;

    const baseUrl = `${req.protocol}://${req.get('host')}`;

    const result = await NewsNoticeService.getAllNewsNotices(
      skip,
      limit,
      search,
      activeStatus,
      baseUrl
    );

    const data = result.data.map(notice => ({
      ...notice,
      imageUrl: notice.image ? `${baseUrl}/uploads/${notice.image}` : null,
    }));

    const { total_page, previous_page, next_page } = calculatePaginationOptions(
      {
        current_page,
        limit,
        total: result.total,
      }
    );

    const meta = {
      current_page,
      limit,
      total_page,
      previous_page,
      next_page,
      total_data: result.total,
    };

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'News notices fetched successfully!',
      data,
      meta,
    });
  }
);

export const deleteNewsNotice = asyncHandler(
  async (req: Request, res: Response) => {
    const { id } = req.params;

    const result = await NewsNoticeService.deleteNewsNotice(id);

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: result.message,
      data: null,
    });
  }
);

const getNewsNoticeById = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const baseUrl = `${req.protocol}://${req.get('host')}`;

  const result = await NewsNoticeService.getNewsNoticeById(id, baseUrl);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'News notice fetched successfully!',
    data: result,
  });
});

export const NewsNoticeController = {
  createNewsNotice: createOfficeStaff,
  getNewsNoticeList,
  deleteNewsNotice,
  getNewsNoticeById,
  updateNewsNotice,
};
