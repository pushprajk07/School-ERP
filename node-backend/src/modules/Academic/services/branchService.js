const Branch = require('../models/Branch');

class BranchService {
  /**
   * Get branches with optional ordering.
   * Matches PHP: BranchService::get()
   */
  async get(instituteId, args = {}) {
    const orderBy = args.order_by || '_id';
    const order = args.order === 'desc' ? -1 : 1;

    return Branch.find({ instituteId })
      .sort({ [orderBy]: order })
      .lean();
  }

  /**
   * Get paginated branches.
   * Matches PHP: BranchRepository::paginate()
   */
  async getBranches(instituteId, perPage = 100, page = 1) {
    const query = { instituteId };
    const skip = (page - 1) * perPage;

    const [data, total] = await Promise.all([
      Branch.find(query).skip(skip).limit(perPage).lean(),
      Branch.countDocuments(query),
    ]);

    return { data, total, page, perPage };
  }

  /**
   * Find branch by ID.
   * Matches PHP: BranchRepository::show()
   */
  async findBranchById(id) {
    return Branch.findById(id).lean();
  }

  /**
   * Create a branch.
   * Matches PHP: BranchService::createBranch() — auto-injects institute_id
   */
  async createBranch(data) {
    return Branch.create(data);
  }

  /**
   * Update a branch.
   * Matches PHP: BranchRepository::update()
   */
  async updateBranch(data, id) {
    return Branch.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  }

  /**
   * Delete a branch.
   * Matches PHP: BranchRepository::delete() — detaches roles then deletes
   * NOTE: Role detach not implemented here; handle in controller if needed.
   */
  async deleteBranchById(id) {
    const branch = await Branch.findByIdAndDelete(id);
    return branch ? 1 : 0;
  }
}

module.exports = new BranchService();
