const Section = require('../models/Section');
const StudentSession = require('../models/StudentSession');

class SectionService {
  /**
   * Get paginated sections with joined class, teacher, and group info.
   * Matches PHP: APISectionController::index() with LEFT JOINs
   */
  async getSections(filter = {}, perPage = 10, page = 1) {
    const query = {};
    if (filter.classId) query.classId = filter.classId;
    if (filter.instituteId) query.instituteId = filter.instituteId;
    if (filter.branchId) query.branchId = filter.branchId;

    const skip = (page - 1) * perPage;

    const [data, total] = await Promise.all([
      Section.find(query)
        .populate('classId', 'className')
        .populate('classTeacherId', 'name')
        .populate('studentGroupId', 'groupName')
        .sort({ _id: 1 })
        .skip(skip)
        .limit(perPage)
        .lean(),
      Section.countDocuments(query),
    ]);

    // Transform to match PHP response shape
    const transformed = data.map((s) => ({
      id: s._id,
      sectionName: s.sectionName,
      className: s.classId?.className || null,
      teacherName: s.classTeacherId?.name || null,
      groupName: s.studentGroupId?.groupName || null,
      ...s,
    }));

    return { data: transformed, total, page, perPage };
  }

  /**
   * Find section by ID with class info.
   * Matches PHP: APISectionController::show() with JOIN classes
   */
  async findSectionById(id) {
    return Section.findById(id)
      .populate('classId')
      .lean();
  }

  /**
   * Create a section.
   */
  async createSection(data) {
    return Section.create(data);
  }

  /**
   * Update a section.
   */
  async updateSection(data, id) {
    return Section.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  }

  /**
   * Delete a section.
   */
  async deleteSectionById(id) {
    const result = await Section.findByIdAndDelete(id);
    return result ? 1 : 0;
  }

  /**
   * Check duplicate section per sectionName + classId + studentGroupId + institute + branch.
   * Matches PHP: APISectionController duplicate check in store/update.
   */
  async checkDuplicate(sectionName, classId, studentGroupId, instituteId, branchId, excludeId = null) {
    const query = { sectionName, classId, studentGroupId, instituteId, branchId };
    if (excludeId) {
      query._id = { $ne: excludeId };
    }
    return Section.findOne(query).lean();
  }

  /**
   * Check if section has students assigned (via StudentSession).
   * Used as delete guard.
   */
  async hasStudents(sectionId) {
    return StudentSession.findOne({ sectionId, deletedAt: null }).lean();
  }

  /**
   * Get sections by class ID.
   * Matches PHP: SectionRepository::getSectionsByClassId()
   */
  async getSectionsByClassId(classId, instituteId, branchId) {
    return Section.find({ classId, instituteId, branchId })
      .select('sectionName classId studentGroupId')
      .lean();
  }

  /**
   * Get all sections (minimal).
   * Matches PHP: SectionRepository::getSections()
   */
  async getAllSections(instituteId, branchId) {
    return Section.find({ instituteId, branchId })
      .select('sectionName classId')
      .lean();
  }
}

module.exports = new SectionService();
