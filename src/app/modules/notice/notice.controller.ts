import { Request, Response } from 'express';
import httpStatus from 'http-status';
import asyncHandler from '../../../shared/asyncHandler';
import sendResponse from '../../../shared/sendResponse';
import { calculatePaginationOptions } from '../../util/paginationHelper';

// import {  departmentService } from './department.service';
import { INotice } from './notice.interface';
import { noticeService } from './notice.service';
const noticeCreate = asyncHandler(async (req: Request, res: Response) => {
  const result = await noticeService.noticeCreate(req.body);
  sendResponse<INotice>(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: 'Notice created successfully. ',
    data: result,
  });
});

const noticeUpdate = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await noticeService.noticeUpdate(id, req.body);
  sendResponse<INotice>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Notice updated successfully. ',
    data: result,
  });
});

const noticeList = asyncHandler(async (req: Request, res: Response) => {
  const pagination = req.query.pagination !== 'false'; // default true
  const current_page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = (current_page - 1) * limit;
  const search = (req.query.search as string) || '';
  const noticeType = (req.query.noticeType as string) || ''; 

  const result = await noticeService.getAllNotice(
    pagination ? skip : 0,
    pagination ? limit : 0,
    search,
    noticeType
  );

  let meta = undefined;
  if (pagination) {
    const { total_page, previous_page, next_page } = calculatePaginationOptions({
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

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Notice fetched successfully!',
    data: result?.data,
    meta,
  });
});


const noticeDelete = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await noticeService.noticeDelete(id);

  sendResponse<INotice>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Notice deleted successfully. ',
    data: result,
  });
});
const noticeGetById = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await noticeService.noticeFindById(id);

  sendResponse<INotice>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Notice fetched successfully. ',
    data: result,
  });
});
export const noticeController = {
  noticeCreate,
  noticeUpdate,
  noticeList,
  noticeDelete,
  noticeGetById,
};
