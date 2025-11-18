import httpStatus from 'http-status';
import ApiError from '../../../errors/ApiError';
import { IAdmissionRequirement } from './admission.interface';
import mongoose from 'mongoose';
import Admission from './admission.model';

export const createAdmissionRequirement = async (
  payload: IAdmissionRequirement
): Promise<IAdmissionRequirement> => {
  const result = await Admission.create(payload);
  return result;
};

export const getAllAdmissionRequirements = async (
  skip: number,
  limit: number,
  search?: string
): Promise<{ data: IAdmissionRequirement[]; total: number }> => {
  const searchQuery = search
    ? { className: { $regex: search, $options: 'i' } }
    : {};

  const query = Admission.find(searchQuery).skip(skip).sort({ createdAt: -1 });

  if (limit > 0) query.limit(limit);

  const [data, total] = await Promise.all([
    query.lean(),
    Admission.countDocuments(searchQuery),
  ]);

  return { data, total };
};

// GET BY ID
const getAdmissionRequirementById = async (
  id: string
): Promise<IAdmissionRequirement> => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(httpStatus.BAD_REQUEST, 'Invalid ID');
  }

  const requirement = await Admission.findById(id);
  if (!requirement) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Admission requirement not found');
  }

  return requirement;
};

// UPDATE
export const updateAdmissionRequirement = async (
  id: string,
  payload: Partial<IAdmissionRequirement>
): Promise<IAdmissionRequirement | null> => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(httpStatus.BAD_REQUEST, 'Invalid ID');
  }

  const updatedRequirement = await Admission.findByIdAndUpdate(
    id,
    { $set: payload },
    { new: true, runValidators: true, omitUndefined: true }
  );

  if (!updatedRequirement) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Admission requirement not found');
  }

  return updatedRequirement;
};

// DELETE
const deleteAdmissionRequirement = async (
  id: string
): Promise<IAdmissionRequirement> => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(httpStatus.BAD_REQUEST, 'Invalid ID');
  }

  const deletedRequirement = await Admission.findByIdAndDelete(id);
  if (!deletedRequirement) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Admission requirement not found');
  }

  return deletedRequirement;
};
export const admissionService = {
  createAdmissionRequirement,
  updateAdmissionRequirement,
  getAllAdmissionRequirements,
  deleteAdmissionRequirement,
  getAdmissionRequirementById,
};
