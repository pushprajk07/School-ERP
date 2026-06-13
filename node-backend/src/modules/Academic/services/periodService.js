const Period = require('../models/Period');

class PeriodService {
  /**
   * Get paginated periods.
   * Matches PHP: PeriodRepository::paginate()
   */
  async getPeriods(instituteId, branchId, perPage = 100, page = 1) {
    const query = { instituteId, branchId };
    const skip = (page - 1) * perPage;

    const [data, total] = await Promise.all([
      Period.find(query)
        .sort({ serialNo: 1, _id: 1 })
        .skip(skip)
        .limit(perPage)
        .lean(),
      Period.countDocuments(query),
    ]);

    return { data, total, page, perPage };
  }

  /**
   * Find period by ID.
   */
  async findPeriodById(id) {
    return Period.findById(id).lean();
  }

  /**
   * Create a period.
   * Matches PHP: PeriodService::createPeriod()
   */
  async createPeriod(data, instituteId, branchId) {
    return Period.create({
      instituteId,
      branchId,
      period: data.period,
      serialNo: data.serialNo ?? data.serial_no ?? 0,
    });
  }

  /**
   * Update a period.
   */
  async updatePeriod(data, id) {
    const updateData = {};
    if (data.period !== undefined) {
      updateData.period = data.period;
    }
    if (data.serialNo !== undefined || data.serial_no !== undefined) {
      updateData.serialNo = data.serialNo ?? data.serial_no;
    }
    return Period.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });
  }

  /**
   * Delete a period.
   */
  async deletePeriodById(id) {
    const result = await Period.findByIdAndDelete(id);
    return result ? 1 : 0;
  }
}

module.exports = new PeriodService();
