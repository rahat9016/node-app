import { ISchoolNotice } from './school-notice.interface';
import { SchoolNotice } from './school-notice.model';

const createNotice = async (payload: ISchoolNotice): Promise<ISchoolNotice> => {
  const result = await SchoolNotice.create(payload);
  return result;
};
const getAllNotices = async (
  skip: number,
  limit: number,
  search: string
): Promise<{ data: any[]; total: number }> => {
  const searchQuery = search
    ? {
        $or: [
          { file: { $regex: search, $options: "i" } },
        ],
      }
    : {};

  const query = SchoolNotice.find(searchQuery).sort({ createdAt: -1 }).select("_id file activeStatus createdAt updatedAt");

  if (limit > 0) query.skip(skip).limit(limit);

  const [data, total] = await Promise.all([
    query.lean(),
    SchoolNotice.countDocuments(searchQuery),
  ]);

  return { data, total };
};

const deleteNotice = async (id: string) => {
  return await SchoolNotice.findByIdAndDelete(id);
};
const getNoticeById = async (id: string) => {
  return await SchoolNotice.findById(id);
};

export const SchoolNoticeService = {
  createNotice,
  getAllNotices,
  deleteNotice,
  getNoticeById
};
