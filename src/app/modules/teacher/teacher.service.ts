import httpStatus from 'http-status';
import ApiError from '../../../errors/ApiError';
import Department from '../department/department.model';
import { ITeacher } from './teacher.interface';
import { Teacher } from './teacher.model';
import { deleteImage } from '../../util/multerConfig';

const createTeacher = async (payload: ITeacher): Promise<ITeacher> => {
  const result = await Teacher.create(payload);
  return result;
};

const updateTeacher = async (
  id: string,
  payload: Partial<ITeacher>
): Promise<ITeacher> => {
  if (payload.department) {
    const departmentExists = await Department.findById(payload.department);
    if (!departmentExists) {
      throw new ApiError(
        httpStatus.BAD_REQUEST,
        'Selected department does not exist'
      );
    }
  }

  // Initialize $set as an empty object first
  const updateData: any = {
    $set: {}
  };

  // Only add fields that are provided
  if (payload.name !== undefined) updateData.$set.name = payload.name;
  if (payload.position !== undefined) updateData.$set.position = payload.position;
  if (payload.dateOfJoining !== undefined) updateData.$set.dateOfJoining = payload.dateOfJoining;
  if (payload.email !== undefined) updateData.$set.email = payload.email;
  if (payload.mobile !== undefined) updateData.$set.mobile = payload.mobile;
  if (payload.image !== undefined) updateData.$set.image = payload.image;
  if (payload.activeStatus !== undefined) updateData.$set.activeStatus = payload.activeStatus;
  if (payload.department !== undefined && payload.department !== null) {
    updateData.$set.department = payload.department;
  }

  // Only update if there are fields to update
  if (Object.keys(updateData.$set).length === 0) {
    throw new ApiError(httpStatus.BAD_REQUEST, 'No fields to update');
  }

  const updatedTeacher = await Teacher.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
  });

  if (!updatedTeacher) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Teacher not found');
  }

  return updatedTeacher;
};

const getTeacherById = async (id: string): Promise<ITeacher | null> => {
  const teacher = await Teacher.findById(id);
  return teacher;
};

const getAllTeachers = async (
  skip: number,
  limit: number,
  search: string
): Promise<{ data: any[]; total: number }> => {
  const searchQuery = search
    ? {
        $or: [
          { name: { $regex: search, $options: 'i' } },
          { email: { $regex: search, $options: 'i' } },
          { mobile: { $regex: search, $options: 'i' } },
        ],
      }
    : {};

  const query = Teacher.find(searchQuery)
    .populate('department', 'name _id')
    .skip(skip)
    .sort({ createdAt: -1 })
    .select(
      '_id name email mobile position dateOfJoining image activeStatus department createdAt updatedAt'
    );

  if (limit > 0) query.limit(limit);

  const [data, total] = await Promise.all([
    query.lean(),
    Teacher.countDocuments(searchQuery),
  ]);

  return { data, total };
};


const getTeachersByDepartment = async (filters: {
  search?: string;
  department?: string;
  activeStatus?: boolean;
}): Promise<any[]> => {
  const { search, department, activeStatus } = filters;

  // Build department query
  const departmentQuery: any = {};
  if (department) {
    departmentQuery._id = department;
  }
  if (activeStatus !== undefined) {
    departmentQuery.activeStatus = activeStatus;
  }

  // Build teacher query
  const teacherQuery: any = {};
  if (search) {
    teacherQuery.$or = [
      { name: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
      { mobile: { $regex: search, $options: 'i' } },
      { position: { $regex: search, $options: 'i' } }
    ];
  }
  if (activeStatus !== undefined) {
    teacherQuery.activeStatus = activeStatus;
  }

  const departments = await Department.find(departmentQuery)
    .select('_id name description activeStatus createdAt')
    .sort({ name: 1 })
    .lean();

  const teachers = await Teacher.find(teacherQuery)
    .populate('department', 'name _id')
    .select('_id name email mobile position dateOfJoining image activeStatus department')
    .sort({ name: 1 })
    .lean();

  // Group teachers by department
  const teachersByDepartment = new Map();
  
  teachers.forEach(teacher => {
    if (teacher.department) {
      const deptId = teacher.department._id.toString();
      if (!teachersByDepartment.has(deptId)) {
        teachersByDepartment.set(deptId, []);
      }
      teachersByDepartment.get(deptId).push({
        _id: teacher._id,
        name: teacher.name,
        email: teacher.email,
        mobile: teacher.mobile,
        position: teacher.position,
        dateOfJoining: teacher.dateOfJoining,
        image: teacher.image,
        activeStatus: teacher.activeStatus,
        imageUrl: teacher.image ? `${process.env.BASE_URL}/uploads/${teacher.image}` : null
      });
    }
  });

  // Build tree structure
  const departmentTree = departments.map(dept => {
    const deptTeachers = teachersByDepartment.get(dept._id.toString()) || [];
    
    return {
      _id: dept._id,
      name: dept.name,
      description: dept.description,
      activeStatus: dept.activeStatus,
      createdAt: dept.createdAt,
      teachers: deptTeachers,
      teacherCount: deptTeachers.length
    };
  });

  return departmentTree;
};

const deleteTeacher = async (id: string): Promise<ITeacher> => {
  const teacher = await Teacher.findById(id);
  if (!teacher) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Teacher not found');
  }

  // Store the image filename before deletion
  const imageFileName = teacher.image;

  // Delete the teacher from database
  const deletedTeacher = await Teacher.findByIdAndDelete(id);
  
  if (!deletedTeacher) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Teacher not found');
  }

  // Delete the associated image file after successful database deletion
  if (imageFileName) {
    const imageDeleted = deleteImage(imageFileName);
    if (!imageDeleted) {
      console.warn(`Teacher deleted but image file not found: ${imageFileName}`);
    }
  }

  return deletedTeacher;
};


export const TeacherService = {
  createTeacher,
  getTeacherById,
  updateTeacher,
  getAllTeachers,
  getTeachersByDepartment,
  deleteTeacher
};
