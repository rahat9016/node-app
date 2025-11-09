import httpStatus from 'http-status';
import ApiError from '../../../errors/ApiError';
import { IFaculty } from './faculty.interface';
import Faculty from './faculty.model';

const facultyCreate = async (
  payload: IFaculty
): Promise<IFaculty | null> => {
  const result = await Faculty.create(payload);
  return result;
};


const facultyUpdate = async (
  id: string | number,
  payload: IFaculty
): Promise<IFaculty | null> => {
  const updatedCategory = await Faculty.findByIdAndUpdate(id, { $set: payload }, {
    new: true,
    runValidators: true,
  }).select('_id name activeStatus createdAt updatedAt');
  return updatedCategory;
};
// const categoryList = async (): Promise<IFaculty[] | null> => {
//   const allMedia = await Faculty.find();
//   return allMedia;
// };



const getAllFaculty = async (
  skip: number,
  limit: number,
  search: string
): Promise<{ data: IFaculty[]; total: number }> => {
  const searchQuery = search
    ? {
        $or: [{ name: { $regex: search, $options: 'i' } }],
      }
    : {};

  const query = Faculty.find(searchQuery)
    .skip(skip)
    .sort({ createdAt: -1 })
    .select('_id name activeStatus createdAt updatedAt');

  if (limit > 0) query.limit(limit); // only apply limit when needed

  const [data, total] = await Promise.all([
    query.lean(),
    Faculty.countDocuments(searchQuery),
  ]);

  return { data, total };
};


const facultyDelete = async (id: string): Promise<IFaculty | null> => {
  const deletedFaculty = await Faculty.findByIdAndDelete(id);

  if (!deletedFaculty) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Faculty not found');
  }
  return deletedFaculty;
};
const facultyFindById = async (id: string): Promise<IFaculty | null> => {
  const facultyById = await Faculty.findById(id);

  if (!facultyById) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Faculty not found');
  }
  return facultyById;
};
export const FacultyService = {
  facultyCreate,
  facultyUpdate,
  getAllFaculty,
  facultyDelete,
  facultyFindById
};
