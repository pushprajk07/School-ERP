const Attendance = require('../models/Attendance');

// Get all attendance
exports.getAllAttendance = async (req, res, next) => {
  try {
    const attendance = await Attendance.find()
      .populate('studentId')
      .populate('classId');
    res.status(200).json({
      success: true,
      count: attendance.length,
      data: attendance,
    });
  } catch (error) {
    next(error);
  }
};

// Get attendance by date
exports.getAttendanceByDate = async (req, res, next) => {
  try {
    const { date, classId } = req.query;
    const query = {};
    if (date) query.date = new Date(date);
    if (classId) query.classId = classId;

    const attendance = await Attendance.find(query)
      .populate('studentId')
      .populate('classId');
    res.status(200).json({
      success: true,
      count: attendance.length,
      data: attendance,
    });
  } catch (error) {
    next(error);
  }
};

// Create attendance
exports.createAttendance = async (req, res, next) => {
  try {
    const attendance = await Attendance.create(req.body);
    res.status(201).json({ success: true, data: attendance });
  } catch (error) {
    next(error);
  }
};

// Bulk create attendance
exports.bulkCreateAttendance = async (req, res, next) => {
  try {
    const { attendanceRecords } = req.body;
    const records = await Attendance.insertMany(attendanceRecords);
    res.status(201).json({
      success: true,
      count: records.length,
      data: records,
    });
  } catch (error) {
    next(error);
  }
};

// Update attendance
exports.updateAttendance = async (req, res, next) => {
  try {
    const attendance = await Attendance.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
      .populate('studentId')
      .populate('classId');
    if (!attendance) {
      return res.status(404).json({ success: false, message: 'Attendance not found' });
    }
    res.status(200).json({ success: true, data: attendance });
  } catch (error) {
    next(error);
  }
};

// Delete attendance
exports.deleteAttendance = async (req, res, next) => {
  try {
    const attendance = await Attendance.findByIdAndDelete(req.params.id);
    if (!attendance) {
      return res.status(404).json({ success: false, message: 'Attendance not found' });
    }
    res.status(200).json({ success: true, message: 'Attendance deleted successfully' });
  } catch (error) {
    next(error);
  }
};
