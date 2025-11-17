import { Request, Response } from 'express';
import httpStatus from 'http-status';
import asyncHandler from '../../../shared/asyncHandler';
import sendResponse from '../../../shared/sendResponse';
import { calculatePaginationOptions } from '../../util/paginationHelper';

// import {  departmentService } from './department.service';
import { IGalleryCategory } from './galleryCategory.interface';
import { galleryCategoryService } from './galleryCategory.service';

const galleryCategoryCreate = asyncHandler(
  async (req: Request, res: Response) => {
    const result = await galleryCategoryService.galleryCategoryCreate(req.body);
    sendResponse<IGalleryCategory>(res, {
      statusCode: httpStatus.CREATED,
      success: true,
      message: 'Category created successfully. ',
      data: result,
    });
  }
);

const galleryCategoryUpdate = asyncHandler(
  async (req: Request, res: Response) => {
    const { id } = req.params;
    const result = await galleryCategoryService.galleryCategoryUpdate(
      id,
      req.body
    );
    sendResponse<IGalleryCategory>(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'Category updated successfully. ',
      data: result,
    });
  }
);

const galleryCategoryList = asyncHandler(
  async (req: Request, res: Response) => {
    const pagination = req.query.pagination !== 'false'; // default true
    const current_page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = (current_page - 1) * limit;
    const search = (req.query.search as string) || '';

    // if pagination is disabled, pass skip=0, limit=0 to fetch all
    const result = await galleryCategoryService.getAllGalleryCategory(
      pagination ? skip : 0,
      pagination ? limit : 0,
      search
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

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'Category fetched successfully!',
      data: result?.data,
      meta,
    });
  }
);

const galleryCategoryDelete = asyncHandler(
  async (req: Request, res: Response) => {
    const { id } = req.params;
    const result = await galleryCategoryService.galleryCategoryDelete(id);

    sendResponse<IGalleryCategory>(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'Category deleted successfully. ',
      data: result,
    });
  }
);
const galleryCategoryGetById = asyncHandler(
  async (req: Request, res: Response) => {
    const { id } = req.params;
    const result = await galleryCategoryService.galleryCategoryFindById(id);

    sendResponse<IGalleryCategory>(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'Category fetched successfully. ',
      data: result,
    });
  }
);
export const galleryCategoryController = {
  galleryCategoryCreate,
  galleryCategoryUpdate,
  galleryCategoryList,
  galleryCategoryDelete,
  galleryCategoryGetById,
};
