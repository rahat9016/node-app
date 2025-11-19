import httpStatus from 'http-status';
import mongoose from 'mongoose';
import ApiError from '../../../errors/ApiError';
import { IAdmissionRequirement } from './admission.interface';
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
  const searchQuery = search ? { name: { $regex: search, $options: 'i' } } : {};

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
// export const updateAdmissionRequirement = async (
//   id: string,
//   payload: Partial<IAdmissionRequirement>
// ): Promise<IAdmissionRequirement | null> => {
//   if (!mongoose.Types.ObjectId.isValid(id)) {
//     throw new ApiError(httpStatus.BAD_REQUEST, 'Invalid ID');
//   }

//   const updatedRequirement = await Admission.findByIdAndUpdate(
//     id,
//     { $set: payload },
//     { new: true, runValidators: true, omitUndefined: true }
//   );

//   if (!updatedRequirement) {
//     throw new ApiError(httpStatus.NOT_FOUND, 'Admission requirement not found');
//   }

//   return updatedRequirement;
// };
export const updateAdmissionRequirement = async (
  id: string,
  payload: Partial<IAdmissionRequirement>
): Promise<IAdmissionRequirement | null> => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(httpStatus.BAD_REQUEST, 'Invalid ID');
  }

  const existing = await Admission.findById(id);
  if (!existing) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Admission requirement not found');
  }

  // ------ Update name / activeStatus ------
  if (payload.name) existing.name = payload.name;
  if (payload.activeStatus !== undefined)
    existing.activeStatus = payload.activeStatus;

  // ------ Update admissionProcess ------
  if (payload.admissionProcess && Array.isArray(payload.admissionProcess)) {
    payload.admissionProcess.forEach(newItem => {
      const index = existing.admissionProcess.findIndex(
        p => p.admissionCategory === newItem.admissionCategory
      );

      // Category already exists -> update points
      if (index !== -1) {
        if (newItem.points) {
          existing.admissionProcess[index].points = newItem.points;
        }
      }
      // Category does not exist -> add it
      else {
        existing.admissionProcess.push({
          admissionCategory: newItem.admissionCategory,
          points: newItem.points || [],
        });
      }
    });
  }

  // Prevent duplicates in DB
  const categories = existing.admissionProcess.map(p => p.admissionCategory);
  if (new Set(categories).size < categories.length) {
    throw new ApiError(
      httpStatus.BAD_REQUEST,
      'Duplicate admissionCategory found. Update rejected.'
    );
  }

  const updated = await existing.save();
  return updated;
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
