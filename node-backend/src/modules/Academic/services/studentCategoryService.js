const StudentCategory = require('../models/StudentCategory');

class StudentCategoryService {
  async getStudentCategories(instituteId, branchId, perPage = 100, page = 1) {
    const query = { instituteId, branchId };
    const skip = (page - 1) * perPage;

    const [data, total] = await Promise.all([
      StudentCategory.find(query).sort({ _id: 1 }).skip(skip).limit(perPage).lean(),
      StudentCategory.countDocuments(query),
    ]);

    return { data, total, page, perPage };
  }

  async findStudentCategoryById(id) {
    return StudentCategory.findById(id).lean();
  }

  async createStudentCategory(data) {
    return StudentCategory.create(data);
  }

  async updateStudentCategory(data, id) {
    return StudentCategory.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  }

  async deleteStudentCategoryById(id) {
    const result = await StudentCategory.findByIdAndDelete(id);
    return result ? 1 : 0;
  }

  async checkDuplicate(name, instituteId, branchId, excludeId = null) {
    const query = { name, instituteId, branchId };
    if (excludeId) query._id = { $ne: excludeId };
    return StudentCategory.findOne(query).lean();
  }
}

module.exports = new StudentCategoryService();
