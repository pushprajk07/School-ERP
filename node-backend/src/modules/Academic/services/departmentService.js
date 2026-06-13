const slugify = require('slugify');
const Department = require('../models/Department');

class DepartmentService {
  /**
   * Get paginated departments.
   * Matches PHP: DepartmentRepository::paginate()
   */
  async getDepartments(instituteId, branchId, perPage = 100, page = 1) {
    const query = { instituteId, branchId };
    const skip = (page - 1) * perPage;

    const [data, total] = await Promise.all([
      Department.find(query)
        .sort({ _id: 1 })
        .skip(skip)
        .limit(perPage)
        .lean(),
      Department.countDocuments(query),
    ]);

    return { data, total, page, perPage };
  }

  /**
   * Find department by ID.
   */
  async findDepartmentById(id) {
    return Department.findById(id).lean();
  }

  /**
   * Create a department.
   * Matches PHP: DepartmentService::createDepartment()
   * Auto-generates slug from department_name + timestamp.
   * Default priority = 100.
   */
  async createDepartment(data, instituteId, branchId) {
    const slug = slugify(data.departmentName || data.department_name, { lower: true }) + '-' + Date.now();
    const priority = data.priority ?? 100;

    return Department.create({
      instituteId,
      branchId,
      departmentName: data.departmentName || data.department_name,
      slug,
      priority,
    });
  }

  /**
   * Update a department.
   */
  async updateDepartment(data, id) {
    const updateData = {};
    if (data.departmentName || data.department_name) {
      updateData.departmentName = data.departmentName || data.department_name;
    }
    if (data.priority !== undefined) {
      updateData.priority = data.priority;
    }
    return Department.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });
  }

  /**
   * Delete a department.
   */
  async deleteDepartmentById(id) {
    const result = await Department.findByIdAndDelete(id);
    return result ? 1 : 0;
  }
}

module.exports = new DepartmentService();
