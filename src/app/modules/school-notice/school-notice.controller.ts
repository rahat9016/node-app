import httpStatus from 'http-status';
import ApiError from '../../../errors/ApiError';
import asyncHandler from '../../../shared/asyncHandler';
import { deleteImage, getUploadsPath } from '../../util/multerConfig';
import { SchoolNoticeService } from './school-notice.service';
import sendResponse from '../../../shared/sendResponse';
import { calculatePaginationOptions } from '../../util/paginationHelper';
import { Request, Response } from 'express';
import fs from "fs";
export const createSchoolNotice = asyncHandler(async (req, res) => {
  try {
    const file = req.file?.filename;

    // File is required
    if (!file) {
      throw new ApiError(httpStatus.BAD_REQUEST, 'File is required');
    }

    const payload = {
      file,
      activeStatus: req.body.activeStatus ?? true,
    };

    const result = await SchoolNoticeService.createNotice(payload);

    const responseData = {
      ...result,
      fileUrl: `${req.protocol}://${req.get('host')}/uploads/${result.file}`,
    };

    res.status(httpStatus.CREATED).json({
      success: true,
      message: 'School notice created successfully!',
      data: responseData,
    });
  } catch (error) {
    if (req.file?.filename) deleteImage(req.file.filename);
    throw error;
  }
});


export const noticeList = asyncHandler(async (req, res) => {
  const pagination = req.query.pagination !== "false"; 
  const current_page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = (current_page - 1) * limit;
  const search = (req.query.search as string) || "";

  const result = await SchoolNoticeService.getAllNotices(
    pagination ? skip : 0,
    pagination ? limit : 0,
    search
  );

  let meta = undefined;
  if (pagination) {
    const { total_page, previous_page, next_page } = calculatePaginationOptions({
      current_page,
      limit,
      total: result.total,
    });

    meta = {
      current_page,
      limit,
      total_page,
      previous_page,
      next_page,
      total_data: result.total,
    };
  }

  // Map file URL
  const data = result.data.map(notice => ({
    ...notice,
    file: notice.file
      ? `${req.protocol}://${req.get("host")}/uploads/${notice.file}`
      : null,
  }));

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "School notices fetched successfully!",
    data,
    meta,
  });
});


export const deleteSchoolNotice = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;

  const notice = await SchoolNoticeService.getNoticeById(id);
  if (!notice) {
    throw new ApiError(httpStatus.NOT_FOUND, "Notice not found");
  }

  // Delete stored file
  if (notice.file) {
    deleteImage(notice.file); 
  }

  await SchoolNoticeService.deleteNotice(id);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Notice deleted successfully",
  });
});

export const downloadSchoolNoticeFile = asyncHandler(async (req, res) => {
  const { id } = req.params;

  // 1. Fetch notice by ID
  const notice = await SchoolNoticeService.getNoticeById(id);
  if (!notice) {
    throw new ApiError(httpStatus.NOT_FOUND, "Notice not found");
  }

  // 2. Get full file path
  const filePath = getUploadsPath(notice.file);

  // 3. Check if file exists
  if (!fs.existsSync(filePath)) {
    throw new ApiError(httpStatus.NOT_FOUND, "File not found on server");
  }

  // 4. Send file as download
  res.download(filePath, notice.file, (err) => {
    if (err) {
      console.error("Error downloading file:", err);
      throw new ApiError(httpStatus.INTERNAL_SERVER_ERROR, "Failed to download file");
    }
  });
});

export const SchoolNoticeController = {
  createSchoolNotice,
  noticeList,
  deleteSchoolNotice,
  downloadSchoolNoticeFile
};
