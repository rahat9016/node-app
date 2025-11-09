import { Request, Response } from 'express';
import httpStatus from 'http-status';
import asyncHandler from '../../../shared/asyncHandler';
import sendResponse from '../../../shared/sendResponse';
import { calculatePaginationOptions } from '../../util/paginationHelper';
import { IFaculty } from './faculty.interface';
import { FacultyService } from './faculty.service';

const facultyCreate = asyncHandler(async (req: Request, res: Response) => {
  const result = await FacultyService.facultyCreate(req.body);
  sendResponse<IFaculty>(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: 'Faculty created successfully. ',
    data: result,
  });
});

const categoryUpdate = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await FacultyService.facultyUpdate(id, req.body);
  sendResponse<IFaculty>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Category updated successfully. ',
    data: result,
  });
});

const facultyList = asyncHandler(async (req: Request, res: Response) => {
  // parse query params
  const pagination = req.query.pagination !== 'false'; // default true
  const current_page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = (current_page - 1) * limit;
  const search = (req.query.search as string) || '';

  // if pagination is disabled, pass skip=0, limit=0 to fetch all
  const result = await FacultyService.getAllFaculty(
    pagination ? skip : 0,
    pagination ? limit : 0,
    search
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
    message: 'Faculty fetched successfully!',
    data: result?.data,
    meta,
  });
});


const facultyDelete = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await FacultyService.facultyDelete(id);

  sendResponse<IFaculty>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Faculty deleted successfully. ',
    data: result,
  });
});
const facultyGetById = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await FacultyService.facultyFindById(id);
  
  sendResponse<IFaculty>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Faculty fetched successfully. ',
    data: result,
  });
});
export const FacultyController = {
  facultyCreate,
  categoryUpdate,
  facultyList,
  facultyDelete,
  facultyGetById
};
