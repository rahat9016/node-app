import { Request, Response } from 'express';
import httpStatus from 'http-status';
import mongoose from 'mongoose';
import ApiError from '../../../errors/ApiError';
import asyncHandler from '../../../shared/asyncHandler';
import sendResponse from '../../../shared/sendResponse';
import { deleteImage } from '../../util/multerConfig';
import { calculatePaginationOptions } from '../../util/paginationHelper';
import { IOfficeStaffs } from './officeStaffs.interface';
import { OfficeStaff } from './officeStaffs.model';
import { OfficeStaffService } from './officeStaffs.service';
import {
  createOfficeStaffZodSchema,
  updateOfficeStaffZodSchema,
} from './officeStaffs.validation';

export const createOfficeStaff = asyncHandler(
  async (req: Request, res: Response) => {
    try {
      if (!req.file) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'Image is required');
      }

      const imageFileName = req.file.filename;

      const parseResult = createOfficeStaffZodSchema.safeParse({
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

      const result = await OfficeStaffService.createOfficeStaff(payload);

      const noticeWithUrl = {
        ...result,
        imageUrl: `${req.protocol}://${req.get('host')}/uploads/${
          result.image
        }`,
      };

      sendResponse(res, {
        statusCode: httpStatus.CREATED,
        success: true,
        message: 'Office staff created successfully!',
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

export const updateOfficeStaff = asyncHandler(
  async (req: Request, res: Response) => {
    const { id } = req.params;

    // Validate notice ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new ApiError(httpStatus.BAD_REQUEST, 'Invalid Office Staff ID');
    }

    const existingNotice = await OfficeStaff.findById(id);
    if (!existingNotice) {
      throw new ApiError(httpStatus.NOT_FOUND, 'Office Staff not found');
    }
    // console.log({existingNotice})
    // Validate request body
    const parseResult = updateOfficeStaffZodSchema.safeParse({
      body: req.body,
    });
    if (!parseResult.success) {
      if (req.file?.filename) deleteImage(req.file.filename);
      throw parseResult.error;
    }

    let newImageFileName: string | undefined;
    if (req.file) {
      newImageFileName = req.file.filename;
    }

    // Build payload only with fields sent
    const payload: Partial<IOfficeStaffs> = {};
    if (req.body.name !== undefined) payload.name = req.body.name;
    if (req.body.designation !== undefined)
      payload.designation = req.body.designation;
    if (req.body.activeStatus !== undefined)
      payload.activeStatus = req.body.activeStatus;
    if (newImageFileName) payload.image = newImageFileName;

    // Update the notice
    const updatedOfficeStaff = await OfficeStaffService.updateOfficeStaff(
      id,
      payload
    );

    // Delete old image if replaced
    if (newImageFileName && existingNotice.image) {
      deleteImage(existingNotice.image);
    }

    const baseUrl = `${req.protocol}://${req.get('host')}`;
    const OfficeStaffWithUrl = {
      ...updatedOfficeStaff,
      imageUrl: updatedOfficeStaff.image
        ? `${baseUrl}/uploads/${updatedOfficeStaff.image}`
        : null,
    };

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'Office Staff updated successfully!',
      data: OfficeStaffWithUrl,
    });
  }
);

export const getOfficeStaffList = asyncHandler(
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

    const result = await OfficeStaffService.getAllOfficeStaffs(
      skip,
      limit,
      search,
      activeStatus,
      baseUrl
    );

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
      message: 'Office staff fetched successfully!',
      data: result.data,
      meta,
    });
  }
);

export const deleteOfficeStaff = asyncHandler(
  async (req: Request, res: Response) => {
    const { id } = req.params;

    const result = await OfficeStaffService.deleteOfficeStaffs(id);

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: result.message,
      data: null,
    });
  }
);

const getOfficeStaffById = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const baseUrl = `${req.protocol}://${req.get('host')}`;

  const result = await OfficeStaffService.getOfficeStaffById(id, baseUrl);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Office staff fetched successfully!',
    data: result,
  });
});

export const OfficeStaffController = {
  createOfficeStaff,
  getOfficeStaffList,
  deleteOfficeStaff,
  getOfficeStaffById,
  updateOfficeStaff,
};
