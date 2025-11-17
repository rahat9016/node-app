import { Request, Response } from 'express';
import httpStatus from 'http-status';
import ApiError from '../../../errors/ApiError';
import asyncHandler from '../../../shared/asyncHandler';
import sendResponse from '../../../shared/sendResponse';
import { deleteImage } from '../../util/multerConfig';
import { calculatePaginationOptions } from '../../util/paginationHelper';
import Department from '../department/department.model';
import { TeacherService } from './teacher.service';
import {
  createTeacherZodSchema,
  updateTeacherZodSchema,
} from './teacher.validation';

const createTeacher = asyncHandler(async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      throw new ApiError(httpStatus.BAD_REQUEST, 'Image is required');
    }

    const imageFileName = req.file.filename;

    const parseResult = createTeacherZodSchema.safeParse({ body: req.body });

    if (!parseResult.success) {
      deleteImage(imageFileName);
      throw parseResult.error;
    }

    const payload = {
      ...req.body,
      image: imageFileName,
    };

    const departmentExists = await Department.findById(req.body.department);
    if (!departmentExists) {
      deleteImage(imageFileName);
      throw new ApiError(
        httpStatus.BAD_REQUEST,
        'Selected department does not exist'
      );
    }

    const result = await TeacherService.createTeacher(payload);

    sendResponse(res, {
      statusCode: httpStatus.CREATED,
      success: true,
      message: 'Teacher created successfully!',
      data: result,
    });
  } catch (error) {
    if (req.file?.filename) {
      deleteImage(req.file.filename);
    }
    throw error;
  }
});

const updateTeacher = asyncHandler(async (req: Request, res: Response) => {
  let newImageFileName: string | undefined;

  try {
    const { id } = req.params;

    const existingTeacher = await TeacherService.getTeacherById(id);
    if (!existingTeacher) {
      throw new ApiError(httpStatus.NOT_FOUND, 'Teacher not found');
    }

    if (req.file) {
      newImageFileName = req.file.filename;
    }

    const parseResult = updateTeacherZodSchema.safeParse({ body: req.body });
    if (!parseResult.success) {
      if (newImageFileName) deleteImage(newImageFileName);
      throw parseResult.error;
    }

    const payload = { ...req.body };

    if (newImageFileName) {
      payload.image = newImageFileName;
    }

    const result = await TeacherService.updateTeacher(id, payload);

    if (newImageFileName && existingTeacher.image) {
      deleteImage(existingTeacher.image);
    }

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'Teacher updated successfully!',
      data: result,
    });
  } catch (error) {
    if (newImageFileName) {
      deleteImage(newImageFileName);
    }
    throw error;
  }
});

const teacherList = asyncHandler(async (req: Request, res: Response) => {
  const current_page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = (current_page - 1) * limit;
  const search = (req.query.search as string) || '';

  const result = await TeacherService.getAllTeachers(skip, limit, search);

  const data = result.data.map(teacher => ({
    ...teacher,
    image: teacher.image
      ? `${req.protocol}://${req.get('host')}/uploads/${teacher.image}`
      : null,
  }));

  const { total_page, previous_page, next_page } = calculatePaginationOptions({
    current_page,
    limit,
    total: result?.total,
  });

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
    message: 'Teachers fetched successfully!',
    data: data,
    meta,
  });
});

const getTeachersByDepartment = asyncHandler(
  async (req: Request, res: Response) => {
    const filters = {
      search: req.query.search as string,
      department: req.query.department as string,
      activeStatus:
        req.query.activeStatus !== undefined
          ? req.query.activeStatus === 'true'
          : undefined,
    };
    const baseUrl = `${req.protocol}://${req.get('host')}`;
    const result = await TeacherService.getTeachersByDepartment(
      filters,
      baseUrl
    );

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'Teachers by department tree fetched successfully!',
      data: result,
    });
  }
);

const deleteTeacher = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;

  const result = await TeacherService.deleteTeacher(id);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Teacher deleted successfully!',
    data: result,
  });
});

export const TeacherController = {
  createTeacher,
  updateTeacher,
  teacherList,
  getTeachersByDepartment,
  deleteTeacher,
};
