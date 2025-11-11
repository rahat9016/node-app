import httpStatus from 'http-status';
import ApiError from '../../../errors/ApiError';
import { IDepartment } from './department.interface';
import department from './department.model';

const departmentCreate = async (
  payload: IDepartment
): Promise<IDepartment | null> => {
  const result = await department.create(payload);
  return result;
};


const departmentUpdate = async (
  id: string | number,
  payload: IDepartment
): Promise<IDepartment | null> => {
  const updatedDepartment = await department.findByIdAndUpdate(id, { $set: payload }, {
    new: true,
    runValidators: true,
  }).select('_id name activeStatus createdAt updatedAt');
  return updatedDepartment;
};

const getAllDepartment = async (
  skip: number,
  limit: number,
  search: string
): Promise<{ data: IDepartment[]; total: number }> => {
  const searchQuery = search
    ? {
        $or: [{ name: { $regex: search, $options: 'i' } }],
      }
    : {};

  const query = department.find(searchQuery)
    .skip(skip)
    .sort({ createdAt: -1 })
    .select('_id name activeStatus createdAt updatedAt');

  if (limit > 0) query.limit(limit); 

  const [data, total] = await Promise.all([
    query.lean(),
    department.countDocuments(searchQuery),
  ]);

  return { data, total };
};


const departmentDelete = async (id: string): Promise<IDepartment | null> => {
  const deletedDepartment = await department.findByIdAndDelete(id);

  if (!deletedDepartment) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Department not found');
  }
  return deletedDepartment;
};
const departmentFindById = async (id: string): Promise<IDepartment | null> => {
  const departmentById = await department.findById(id);

  if (!departmentById) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Department not found');
  }
  return departmentById;
};
export const departmentService = {
  departmentCreate,
  departmentUpdate,
  getAllDepartment,
  departmentDelete,
  departmentFindById
};
