import { Request, Response } from 'express';
import { NewsTagService } from './newsTag.service';
import sendResponse from '../../../shared/sendResponse';
import httpStatus from 'http-status';
import { calculatePaginationOptions } from '../../util/paginationHelper';
import asyncHandler from '../../../shared/asyncHandler';

const createNewsTag = async (req: Request, res: Response) => {
  const result = await NewsTagService.newsTagCreate(req.body);
  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: 'News tag created successfully',
    data: result,
  });
};

const getNewsTags = asyncHandler(async (req: Request, res: Response) => {
  const pagination = req.query.pagination !== 'false'; // default true
  const current_page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = (current_page - 1) * limit;
  const search = (req.query.search as string) || '';

  const result = await NewsTagService.getAllNewsTags(
    pagination ? skip : 0,
    pagination ? limit : 0,
    search
  );

  let meta = undefined;
  if (pagination) {
    const { total_page, previous_page, next_page } = calculatePaginationOptions(
      {
        current_page,
        limit,
        total: result?.total,
      }
    );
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
    message: 'News tags fetched successfully!',
    data: result?.data,
    meta,
  });
});

const getNewsTag = async (req: Request, res: Response) => {
  const result = await NewsTagService.getNewsTagById(req.params.id);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'News tag fetched successfully',
    data: result,
  });
};

const updateNewsTag = async (req: Request, res: Response) => {
  const result = await NewsTagService.updateNewsTagById(
    req.params.id,
    req.body
  );
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'News tag updated successfully',
    data: result,
  });
};

const deleteNewsTag = async (req: Request, res: Response) => {
  const result = await NewsTagService.deleteNewsTagById(req.params.id);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'News tag deleted successfully',
    data: result,
  });
};

export const NewsTagController = {
  createNewsTag,
  getNewsTags,
  getNewsTag,
  updateNewsTag,
  deleteNewsTag,
};
