import { Request, Response } from 'express';
import httpStatus from 'http-status';
import asyncHandler from '../../../shared/asyncHandler';
import sendResponse from '../../../shared/sendResponse';

import { calculatePaginationOptions } from '../../util/paginationHelper';
import { IAdmissionRequirement } from './admission.interface';
import { admissionService } from './admission.service';

const admissionRequirementCreate = asyncHandler(
  async (req: Request, res: Response) => {
    const result = await admissionService.createAdmissionRequirement(
      req.body
    );
    sendResponse<IAdmissionRequirement>(res, {
      statusCode: httpStatus.CREATED,
      success: true,
      message: 'Admission requirement created successfully.',
      data: result,
    });
  }
);

// GET ALL
// const admissionRequirementList = asyncHandler(async (req: Request, res: Response) => {
//   const pagination = req.query.pagination !== 'false'; 
//   const current_page = Number(req.query.page) || 1;
//   const limit = Number(req.query.limit) || 10;
//   const skip = (current_page - 1) * limit;
//   const search = (req.query.search as string) || '';

//   // fetch admission requirements
//   const result = await admissionService.getAllAdmissionRequirements(
//     pagination ? skip : 0,
//     pagination ? limit : 0,
//     search
//   );

//   let meta = undefined;
//   if (pagination) {
//     const { total_page, previous_page, next_page } = calculatePaginationOptions({
//       current_page,
//       limit,
//       total: result.total,
//     });

//     meta = {
//       current_page,
//       limit,
//       total_page,
//       previous_page,
//       next_page,
//       total_data: result.total,
//     };
//   }

//   sendResponse(res, {
//     statusCode: httpStatus.OK,
//     success: true,
//     message: 'Admission requirements fetched successfully!',
//     data: result.data,
//     meta,
//   });
// });
const admissionRequirementList = asyncHandler(async (req: Request, res: Response) => {
  const pagination = req.query.pagination !== "false";
  const current_page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = (current_page - 1) * limit;
  const search = (req.query.search as string) || "";

  const result = await admissionService.getAllAdmissionRequirements(
    pagination ? skip : 0,
    pagination ? limit : 0,
    search
  );

  // Transform to grouped structure
  const groupedData = result.data.reduce((acc: any, item: any) => {
    if (!acc[item.name]) {
      acc[item.name] = {
        name: item.name,
        activeStatus: item.activeStatus,
        categories: {}
      };
    }

    if (!acc[item.name].categories[item.admissionCategory]) {
      acc[item.name].categories[item.admissionCategory] = [];
    }

    acc[item.name].categories[item.admissionCategory].push(...item.points);

    return acc;
  }, {});

  // Convert object → array output
  const finalData = Object.values(groupedData);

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

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Admission requirements fetched successfully!",
    data: finalData,
    meta,
  });
});
// GET BY ID
const getAdmissionRequirementById = asyncHandler(
  async (req: Request, res: Response) => {
    const { id } = req.params;
    const result = await admissionService.getAdmissionRequirementById(id);
    sendResponse<IAdmissionRequirement>(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'Admission requirement fetched successfully.',
      data: result,
    });
  }
);

// UPDATE
const admissionRequirementUpdate = asyncHandler(
  async (req: Request, res: Response) => {
    const { id } = req.params;
    const payload = req.body;
    const result = await admissionService.updateAdmissionRequirement(
      id,
      payload
    );
    sendResponse<IAdmissionRequirement>(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'Admission requirement updated successfully.',
      data: result,
    });
  }
);

// DELETE
const admissionRequirementDelete = asyncHandler(
  async (req: Request, res: Response) => {
    const { id } = req.params;
    const result = await admissionService.deleteAdmissionRequirement(id);
    sendResponse<IAdmissionRequirement>(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'Admission requirement deleted successfully.',
      data: result,
    });
  }
);
export const admissionController = {
  admissionRequirementCreate,
  admissionRequirementList,
  getAdmissionRequirementById,
  admissionRequirementUpdate,
  admissionRequirementDelete,
};
