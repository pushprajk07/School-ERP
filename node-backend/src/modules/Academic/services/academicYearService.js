const AcademicYear = require('../models/AcademicYear');

class AcademicYearService {
  /**
   * Get paginated academic years with optional filters.
   * Matches PHP: AcademicYearRepository::paginate()
   */
  async getAcademicYears(filter = {}, perPage = 100, page = 1) {
    const query = {};

    // Dynamic filters matching PHP: session LIKE, year LIKE
    if (filter.session) {
      query.session = { $regex: filter.session, $options: 'i' };
    }
    if (filter.year) {
      query.year = { $regex: filter.year, $options: 'i' };
    }

    const skip = (page - 1) * perPage;
    const [data, total] = await Promise.all([
      AcademicYear.find(query)
        .select('session year')
        .sort({ _id: 1 })
        .skip(skip)
        .limit(perPage)
        .lean(),
      AcademicYear.countDocuments(query),
    ]);

    return { data, total, page, perPage };
  }

  /**
   * Find academic year by ID.
   * Matches PHP: AcademicYearRepository::show()
   */
  async findAcademicYearById(id) {
    return AcademicYear.findById(id).lean();
  }

  /**
   * Create a new academic year.
   * Matches PHP: AcademicYearRepository::create()
   */
  async createAcademicYear(data) {
    return AcademicYear.create(data);
  }

  /**
   * Update an academic year.
   * Matches PHP: AcademicYearRepository::update()
   */
  async updateAcademicYear(data, id) {
    return AcademicYear.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  }

  /**
   * Delete an academic year.
   * Matches PHP: AcademicYearRepository::delete()
   */
  async deleteAcademicYearById(id) {
    const result = await AcademicYear.findByIdAndDelete(id);
    return result ? 1 : 0;
  }

  /**
   * Check if an academic year with given session or year already exists.
   * Optionally exclude a specific ID (for update checks).
   * Matches PHP: controller-level duplicate check
   */
  async checkDuplicate(session, year, excludeId = null) {
    const query = {
      $or: [{ session }, { year }],
    };
    if (excludeId) {
      query._id = { $ne: excludeId };
    }
    return AcademicYear.findOne(query).lean();
  }
}

module.exports = new AcademicYearService();
