const Subject = require('../models/Subject');

class SubjectService {
  /**
   * Get paginated subjects with class join.
   * Matches PHP: APISubjectController::index() with JOIN classes
   */
  async getSubjects(filter = {}, perPage = 10, page = 1) {
    const query = { deletedAt: null };
    if (filter.instituteId) query.instituteId = filter.instituteId;
    if (filter.branchId) query.branchId = filter.branchId;
    if (filter.classId) query.classId = filter.classId;

    const skip = (page - 1) * perPage;

    const [data, total] = await Promise.all([
      Subject.find(query)
        .populate('classId', 'className')
        .sort({ _id: 1 })
        .skip(skip)
        .limit(perPage)
        .lean(),
      Subject.countDocuments(query),
    ]);

    return { data, total, page, perPage };
  }

  /**
   * Find subject by ID.
   */
  async findSubjectById(id) {
    return Subject.findOne({ _id: id, deletedAt: null }).lean();
  }

  /**
   * Create a subject.
   */
  async createSubject(data) {
    return Subject.create(data);
  }

  /**
   * Update a subject.
   */
  async updateSubject(data, id) {
    return Subject.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  }

  /**
   * Soft delete a subject.
   * Matches PHP: SoftDeletes trait behavior
   */
  async deleteSubjectById(id) {
    const result = await Subject.findByIdAndUpdate(id, { deletedAt: new Date() });
    return result ? 1 : 0;
  }

  /**
   * Check duplicate subject (same class+group with same code OR name).
   * Matches PHP: APISubjectController::store() duplicate check
   */
  async checkDuplicate(classId, groupId, subjectCode, subjectName) {
    return Subject.findOne({
      classId,
      groupId,
      deletedAt: null,
      $or: [{ subjectCode }, { subjectName }],
    }).lean();
  }

  /**
   * Get subjects by class ID.
   * Matches PHP: SubjectService::getSubjectsByClassId()
   */
  async getSubjectsByClassId(classId) {
    return Subject.find({ classId, deletedAt: null }).lean();
  }
}

module.exports = new SubjectService();
