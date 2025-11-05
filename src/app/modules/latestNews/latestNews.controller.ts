import { Request, Response } from 'express';
import httpStatus from 'http-status';
import ApiError from '../../../errors/ApiError';
import asyncHandler from '../../../shared/asyncHandler';
import sendResponse from '../../../shared/sendResponse';
import { calculatePaginationOptions } from '../../util/paginationHelper';
import { ILatestNews } from './latestNews.interface';
import { LatestNewsService } from './latestNews.service';

const createLatestNews = asyncHandler(async (req: Request, res: Response) => {
  const { name } = req.body;
  const latestNews = await LatestNewsService.createLatestNews(name);
  sendResponse<ILatestNews>(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: 'Latest news created.',
    data: latestNews,
  });
});

const latestNewsList = asyncHandler(async (req: Request, res: Response) => {
  const current_page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = (current_page - 1) * limit;
  const search = (req.query.search as string) || '';

  const result = await LatestNewsService.getAllLatestNews(skip, limit, search);
  const { total_page, previous_page, next_page } = calculatePaginationOptions({
    current_page,
    limit,
    total: result?.total,
  });
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'News fetched successfully!',
    data: result?.data,
    meta: {
      current_page,
      limit,
      total_page,
      previous_page,
      next_page,
      total_data: result?.total,
    },
  });
});

const getLatestNewsById = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await LatestNewsService.getLatestNewsById(id);
  if (!result) {
    throw new ApiError(httpStatus.NOT_FOUND, 'No news found');
  }
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Successfully fetched data!',
    data: result,
  });
});

export const updateLatestNews = asyncHandler(
  async (req: Request, res: Response) => {
    const { id } = req.params;

    const updatedNews = await LatestNewsService.updateLatestNews(id, req.body);

    if (!updatedNews)
      throw new ApiError(httpStatus.NOT_FOUND, 'No news found to update');

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'News updated successfully',
      data: updatedNews,
    });
  }
);


export const deleteLatestNews = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;

  const deletedNews = await LatestNewsService.deleteLatestNews(id);

  if (!deletedNews) {
    throw new ApiError(httpStatus.NOT_FOUND, 'No news found to delete');
  }

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'News deleted successfully',
    data: deletedNews,
  });
});

export const LatestNewsController = {
  createLatestNews,
  latestNewsList,
  getLatestNewsById,
  updateLatestNews,
  deleteLatestNews
};
