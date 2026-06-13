const Teacher = require('../../Academic/models/Teacher');
const Class = require('../../Academic/models/Class');
const Subject = require('../../Academic/models/Subject');
const User = require('../../../models/User');
const jwt = require('jsonwebtoken');

// Helper to generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE,
  });
};

// @desc    Teacher Portal Login
// @route   POST /api/teacher/v1/teacher-login
// @access  Public
exports.teacherLogin = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password',
      });
    }

    // Find User
    const user = await User.findOne({ email, role: 'teacher' }).select('+password');
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials or access denied',
      });
    }

    // Match password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials',
      });
    }

    // Fetch associated Teacher profile
    const teacherProfile = await Teacher.findOne({ email }).populate('classIds subjectIds');

    const token = generateToken(user._id);

    res.status(200).json({
      success: true,
      message: 'Teacher login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        profile: teacherProfile || null,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get Teacher Profile
// @route   GET /api/teacher/my-profile
// @access  Private (Teacher)
exports.myProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const teacher = await Teacher.findOne({ email: user.email }).populate('classIds subjectIds');
    if (!teacher) {
      return res.status(404).json({
        success: false,
        message: 'Academic teacher profile not found. Please contact administration.',
      });
    }

    res.status(200).json({
      success: true,
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
        teacher,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update Teacher Profile
// @route   POST /api/teacher/profile-update
// @access  Private (Teacher)
exports.profileUpdate = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const teacher = await Teacher.findOne({ email: user.email });
    if (!teacher) {
      return res.status(404).json({ success: false, message: 'Teacher profile not found' });
    }

    if (req.body.phone) teacher.phone = req.body.phone;
    if (req.body.qualification) teacher.qualification = req.body.qualification;
    if (req.body.specialization) teacher.specialization = req.body.specialization;

    await teacher.save();

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: teacher,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get Teacher's Timetable / Schedule
// @route   GET /api/teacher/class-schedule
// @access  Private (Teacher)
exports.classSchedule = async (req, res, next) => {
  try {
    const teacher = await Teacher.findOne({ email: req.user.email })
      .populate({
        path: 'subjectIds',
        populate: { path: 'classId' }
      })
      .populate('classIds');
    if (!teacher) {
      return res.status(404).json({ success: false, message: 'Teacher profile not found' });
    }

    // Dynamically build schedule based on assigned subjects & classes
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
    const periods = ['1st', '2nd', '3rd', '4th'];
    const times = ['09:00 AM - 09:45 AM', '09:45 AM - 10:30 AM', '10:45 AM - 11:30 AM', '11:30 AM - 12:15 PM'];
    const rooms = ['Room 101', 'Room 204', 'Room 302', 'Seminar Hall'];

    const schedule = [];
    if (teacher.subjectIds && teacher.subjectIds.length > 0) {
      teacher.subjectIds.forEach((subj, idx) => {
        const dayIdx = idx % days.length;
        const periodIdx = Math.floor(idx / days.length) % periods.length;
        const targetClass = subj.classId;
        
        schedule.push({
          day: days[dayIdx],
          period: periods[periodIdx],
          class: targetClass ? (targetClass.name || targetClass.className || 'Assigned Class') : 'General Class',
          subject: subj.name || 'Mathematics',
          time: times[periodIdx],
          room: rooms[idx % rooms.length]
        });
      });
    } else {
      // Fallback if no subjects are assigned yet
      schedule.push(
        { day: 'Monday', period: '1st', class: 'Grade 10-A', subject: 'Mathematics (Demo)', time: '09:00 AM - 09:45 AM', room: 'Room 302' },
        { day: 'Wednesday', period: '3rd', class: 'Grade 11-B', subject: 'Calculus (Demo)', time: '10:45 AM - 11:30 AM', room: 'Room 204' }
      );
    }

    res.status(200).json({
      success: true,
      data: schedule,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get List of Assignments
// @route   GET /api/teacher/assignments
// @access  Private (Teacher)
exports.assignments = async (req, res, next) => {
  try {
    const teacher = await Teacher.findOne({ email: req.user.email });
    if (!teacher) {
      return res.status(404).json({ success: false, message: 'Teacher profile not found' });
    }

    // Mock assignments structured beautifully
    const mockAssignments = [
      { id: '1', title: 'Calculus Derivatives Exercise', class: 'Grade 11', subject: 'Mathematics', dueDate: '2026-06-10', totalSubmissions: 14, status: 'Active' },
      { id: '2', title: 'Electromagnetic Field Essay', class: 'Grade 12', subject: 'Physics', dueDate: '2026-06-12', totalSubmissions: 9, status: 'Active' },
    ];

    res.status(200).json({
      success: true,
      data: mockAssignments,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create an Assignment
// @route   POST /api/teacher/create-assignment
// @access  Private (Teacher)
exports.createAssignment = async (req, res, next) => {
  try {
    const { title, classId, subjectId, dueDate, description } = req.body;

    if (!title || !classId || !subjectId || !dueDate) {
      return res.status(400).json({
        success: false,
        message: 'Please provide title, classId, subjectId and dueDate',
      });
    }

    res.status(201).json({
      success: true,
      message: 'Assignment created successfully',
      data: {
        id: Math.floor(Math.random() * 1000).toString(),
        title,
        classId,
        subjectId,
        dueDate,
        description: description || '',
        createdAt: new Date(),
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get Teacher Lessons Planning / Chapters
// @route   GET /api/teacher/class-lessons
// @access  Private (Teacher)
exports.classLessons = async (req, res, next) => {
  try {
    const mockLessons = [
      { id: '101', subject: 'Mathematics', class: 'Grade 10', topic: 'Trigonometry Ratios', duration: '3 Lectures', status: 'Completed' },
      { id: '102', subject: 'Mathematics', class: 'Grade 10', topic: 'Sine & Cosine Laws', duration: '2 Lectures', status: 'In Progress' },
    ];

    res.status(200).json({
      success: true,
      data: mockLessons,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get School Prayer schedule / routine
// @route   GET /api/teacher/prayer
// @access  Private (Teacher)
exports.prayer = async (req, res, next) => {
  try {
    const mockPrayers = [
      { name: 'Morning Assembly Prayer', time: '08:15 AM - 08:30 AM', supervisor: 'Mr. Robert Lewis' },
      { name: 'Midday Prayer / Quiet Hour', time: '01:30 PM - 01:50 PM', supervisor: 'Mrs. Emily Watson' },
    ];

    res.status(200).json({
      success: true,
      data: mockPrayers,
    });
  } catch (error) {
    next(error);
  }
};
