const ClassModel = require('../models/Class');
const Section = require('../models/Section');

class ClassService {
  /**
   * Get paginated classes.
   * Matches PHP: ClassModelRepository::paginate()
   */
  async getClasses(instituteId, branchId, perPage = 100, page = 1) {
    const query = { instituteId, branchId };
    const skip = (page - 1) * perPage;

    const [data, total] = await Promise.all([
      ClassModel.find(query).sort({ _id: 1 }).skip(skip).limit(perPage).lean(),
      ClassModel.countDocuments(query),
    ]);

    return { data, total, page, perPage };
  }

  /**
   * Find class by ID.
   */
  async findClassById(id) {
    return ClassModel.findById(id).lean();
  }

  /**
   * Create a class.
   * Matches PHP: ClassService::createClass() — auto-injects institute_id + branch_id
   */
  async createClass(data) {
    return ClassModel.create(data);
  }

  /**
   * Update a class.
   */
  async updateClass(data, id) {
    return ClassModel.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  }

  /**
   * Delete a class.
   */
  async deleteClassById(id) {
    const result = await ClassModel.findByIdAndDelete(id);
    return result ? 1 : 0;
  }

  /**
   * Check if a class name already exists in the same institute/branch.
   * Optionally exclude a specific ID (for update).
   */
  async checkDuplicate(className, instituteId, branchId, excludeId = null) {
    const query = { className, instituteId, branchId };
    if (excludeId) {
      query._id = { $ne: excludeId };
    }
    return ClassModel.findOne(query).lean();
  }

  /**
   * Check if a class has sections assigned.
   * Used as delete guard.
   */
  async hasSections(classId) {
    return Section.findOne({ classId }).lean();
  }
}

module.exports = new ClassService();
