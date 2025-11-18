import { Request, Response } from 'express';
import httpStatus from 'http-status';
import asyncHandler from '../../../shared/asyncHandler';
import { contactInformationService } from './contact-information.service';

const createContactInfoController = asyncHandler(
  async (req: Request, res: Response) => {
    const result = await contactInformationService.createContactInfo(req.body);

    res.status(httpStatus.CREATED).json({
      success: true,
      message: 'Contact info created successfully',
      data: result,
    });
  }
);

const updateContactInfoController = asyncHandler(
  async (req: Request, res: Response) => {
    const result = await contactInformationService.updateContactInfo(
      req.body
    );

    res.status(httpStatus.OK).json({
      success: true,
      message: 'Contact info updated successfully',
      data: result,
    });
  }
);

const getContactInfoController = asyncHandler(
  async (req: Request, res: Response) => {
    const result = await contactInformationService.getContactInfo();

    res.status(httpStatus.OK).json({
      success: true,
      message: 'Contact info retrieved successfully',
      data: result,
    });
  }
);

export const contactInformationController = {
  createContactInfoController,
  getContactInfoController,
  updateContactInfoController,
};
