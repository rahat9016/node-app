import { Request, Response } from 'express';
import httpStatus from 'http-status';
import asyncHandler from '../../../shared/asyncHandler';
import sendResponse from '../../../shared/sendResponse';
import { calculatePaginationOptions } from '../../util/paginationHelper';

// import {  departmentService } from './department.service';
import { IDepartment } from './department.interface';
import { departmentService } from './department.service';
const departmentCreate = asyncHandler(async (req: Request, res: Response) => {
  const result = await departmentService.departmentCreate(req.body);
  sendResponse<IDepartment>(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: 'Department created successfully. ',
    data: result,
  });
});

const departmentUpdate = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await departmentService.departmentUpdate(id, req.body);
  sendResponse<IDepartment>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Department updated successfully. ',
    data: result,
  });
});

const departmentList = asyncHandler(async (req: Request, res: Response) => {
  // parse query params
  const pagination = req.query.pagination !== 'false'; // default true
  const current_page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = (current_page - 1) * limit;
  const search = (req.query.search as string) || '';

  // if pagination is disabled, pass skip=0, limit=0 to fetch all
  const result = await departmentService.getAllDepartment(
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
    message: 'Department fetched successfully!',
    data: result?.data,
    meta,
  });
});


const departmentDelete = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await departmentService.departmentDelete(id);

  sendResponse<IDepartment>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Department deleted successfully. ',
    data: result,
  });
});
const departmentGetById = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await departmentService.departmentFindById(id);
  
  sendResponse<IDepartment>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Department fetched successfully. ',
    data: result,
  });
});
export const departmentController = {
   departmentCreate,
   departmentUpdate,
  departmentList,
   departmentDelete,
  departmentGetById
};
