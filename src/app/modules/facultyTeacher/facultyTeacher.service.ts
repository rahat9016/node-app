import httpStatus from 'http-status';
import ApiError from '../../../errors/ApiError';
import { IFacultyTeacher } from './facultyTeacher.interface';
import { Blog } from './facultyTeacher.model';

// ? Create Blog

const createBlog = async (payload: IFacultyTeacher): Promise<IFacultyTeacher | null> => {
  const result = await Blog.create(payload);
  return result;
};

// ? Get all blogs

const getAllBlogs = async (): Promise<IFacultyTeacher[] | null> => {
  const result = await Blog.find();
  return result;
};

// ? Get active blogs

const getActiveBlogs = async (): Promise<IFacultyTeacher[] | null> => {
  const result = await Blog.find({ activeStatus: true });
  return result;
};

// ? Get a single blog

const getSingleBlog = async (id: string): Promise<IFacultyTeacher | null> => {
  const result = await Blog.findById(id);
  return result;
};

// ? Update blog

const updateBlog = async (
  id: string,
  payload: Partial<IFacultyTeacher>
): Promise<IFacultyTeacher | null> => {
  const isExist = await Blog.findOne({ id });

  if (!isExist) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Blog not found');
  }

  const updatedBlogData = payload;

  const result = await Blog.findOneAndUpdate({ id }, updatedBlogData, {
    new: true,
  });
  return result;
};

export const BlogService = {
  createBlog,
  getAllBlogs,
  getActiveBlogs,
  getSingleBlog,
  updateBlog,
};
