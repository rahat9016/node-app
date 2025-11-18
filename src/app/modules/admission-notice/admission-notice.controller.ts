import { Request, Response } from 'express';
import httpStatus from 'http-status';
import ApiError from '../../../errors/ApiError';
import asyncHandler from '../../../shared/asyncHandler';
import sendResponse from '../../../shared/sendResponse';
import { deleteImage } from '../../util/multerConfig';
import { calculatePaginationOptions } from '../../util/paginationHelper';
import { AdmissionNoticeService } from './admission-notice.service';
import {
  createAdmissionNoticeZodSchema,
  updateAdmissionNoticeZodSchema,
} from './admission-notice.validation';

const createAdmissionNotice = asyncHandler(
  async (req: Request, res: Response) => {
    try {
      if (!req.file) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'Image is required');
      }

      const imageFileName = req.file.filename;

      const parseResult = createAdmissionNoticeZodSchema.safeParse({
        body: req.body,
      });
      if (!parseResult.success) {
        deleteImage(imageFileName);
        throw parseResult.error;
      }
      const payload = {
        ...req.body,
        image: imageFileName,
        activeStatus: req.body.activeStatus ?? true,
      };

      const result = await AdmissionNoticeService.createAdmissionNotice(
        payload
      );

      const admissionNoticeWithUrl = {
        ...result,
        imageUrl: `${req.protocol}://${req.get('host')}/uploads/${
          result.image
        }`,
      };

      sendResponse(res, {
        statusCode: httpStatus.CREATED,
        success: true,
        message: 'Admission notice created successfully!',
        data: admissionNoticeWithUrl,
      });
    } catch (error) {
      if (req.file?.filename) {
        deleteImage(req.file.filename);
      }
      throw error;
    }
  }
);

const updateAdmissionNotice = asyncHandler(
  async (req: Request, res: Response) => {
    let newImageFileName: string | undefined;

    try {
      const { id } = req.params;

      const existingAdmissionNotice =
        await AdmissionNoticeService.getAdmissionNoticeById(id);
      if (!existingAdmissionNotice) {
        throw new ApiError(httpStatus.NOT_FOUND, 'Admission notice not found');
      }

      if (req.file) {
        newImageFileName = req.file.filename;
      }

      const parseResult = updateAdmissionNoticeZodSchema.safeParse({
        body: req.body,
      });
      if (!parseResult.success) {
        if (newImageFileName) deleteImage(newImageFileName);
        throw parseResult.error;
      }

      const payload = { ...req.body };

      if (newImageFileName) {
        payload.image = newImageFileName;
      }

      const result = await AdmissionNoticeService.updateAdmissionNotice(
        id,
        payload
      );

      if (newImageFileName && existingAdmissionNotice.image) {
        deleteImage(existingAdmissionNotice.image);
      }

      sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'Admission notice updated successfully!',
        data: result,
      });
    } catch (error) {
      if (newImageFileName) {
        deleteImage(newImageFileName);
      }
      throw error;
    }
  }
);

const admissionNoticeList = asyncHandler(
  async (req: Request, res: Response) => {
    const current_page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = (current_page - 1) * limit;
    const search = (req.query.search as string) || '';

    const result = await AdmissionNoticeService.getAllAdmissionNotice(
      skip,
      limit,
      search
    );

    const data = result.data.map(gallery => ({
      ...gallery,
      image: gallery.image
        ? `${req.protocol}://${req.get('host')}/uploads/${gallery.image}`
        : null,
    }));

    const { total_page, previous_page, next_page } = calculatePaginationOptions(
      {
        current_page,
        limit,
        total: result?.total,
      }
    );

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
      message: 'Admission notice fetched successfully!',
      data: data,
      meta,
    });
  }
);

const deleteAdmissionNotice = asyncHandler(
  async (req: Request, res: Response) => {
    const { id } = req.params;

    const result = await AdmissionNoticeService.deleteAdmissionNotice(id);

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'Admission notice deleted successfully!',
      data: result,
    });
  }
);

export const AdmissionNoticeController = {
  createAdmissionNotice,
  updateAdmissionNotice,
  admissionNoticeList,
  deleteAdmissionNotice,
};
