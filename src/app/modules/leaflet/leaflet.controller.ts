import { Request, Response } from 'express';
import httpStatus from 'http-status';
import ApiError from '../../../errors/ApiError';
import asyncHandler from '../../../shared/asyncHandler';
import sendResponse from '../../../shared/sendResponse';
import { LeafletService } from './leaflet.service';
import { calculatePaginationOptions } from '../../util/paginationHelper';

const createLeaflet = asyncHandler(async (req: Request, res: Response) => {
  if (!req.file) {
    throw new ApiError(httpStatus.BAD_REQUEST, 'Leaflet image is required');
  }

  const result = await LeafletService.createLeaflet(req.file);

  const leafletWithUrl = {
    ...result,
    imageUrl: `${req.protocol}://${req.get('host')}/uploads/${result.image}`
  };

  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: 'Leaflet uploaded successfully!',
    data: leafletWithUrl,
  });
});

const getAllLeaflets = asyncHandler(async (req: Request, res: Response) => {
  const current_page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = (current_page - 1) * limit;

  const result = await LeafletService.getAllLeaflets(skip, limit);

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

  const leafletsWithUrls = result.data.map(leaflet => ({
    ...leaflet,
    imageUrl: `${req.protocol}://${req.get('host')}/uploads/${leaflet.image}`
  }));

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Leaflets fetched successfully!',
    data: leafletsWithUrls,
    meta,
  });
});

const getLeafletById = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;

  const result = await LeafletService.getLeafletById(id);

  const leafletWithUrl = {
    ...result,
    imageUrl: `${req.protocol}://${req.get('host')}/uploads/${result.image}`
  };

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Leaflet fetched successfully!',
    data: leafletWithUrl,
  });
});

const deleteLeaflet = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;

  const result = await LeafletService.deleteLeaflet(id);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Leaflet deleted successfully!',
    data: result,
  });
});

export const LeafletController = {
  createLeaflet,
  getAllLeaflets,
  getLeafletById,
  deleteLeaflet,
};