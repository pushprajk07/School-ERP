require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Models
const User = require('./models/User');
const Class = require('./modules/Academic/models/Class');
const Subject = require('./modules/Academic/models/Subject');
const Student = require('./modules/Academic/models/Student');
const Teacher = require('./modules/Academic/models/Teacher');

// Dummy models if any for validation
const InstituteSchema = new mongoose.Schema({ name: String }, { strict: false });
const BranchSchema = new mongoose.Schema({ name: String }, { strict: false });
const Institute = mongoose.models.Institute || mongoose.model('Institute', InstituteSchema);
const Branch = mongoose.models.Branch || mongoose.model('Branch', BranchSchema);

const dbUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/school-erp';

const seedDatabase = async () => {
  try {
    console.log('Connecting to database:', dbUri);
    await mongoose.connect(dbUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB Connected.');

    // 1. Clear Existing Data
    console.log('Clearing old collections...');
    await User.deleteMany({});
    await Class.deleteMany({});
    await Subject.deleteMany({});
    await Student.deleteMany({});
    await Teacher.deleteMany({});
    await Institute.deleteMany({});
    await Branch.deleteMany({});

    // 2. Define IDs
    const instituteId = new mongoose.Types.ObjectId('654321098765432109876543');
    const branchId = new mongoose.Types.ObjectId('654321098765432109876542');
    const classId = new mongoose.Types.ObjectId('654321098765432109876541');
    const subjectId = new mongoose.Types.ObjectId('654321098765432109876540');

    // 3. Create Tenant Infrastructure
    console.log('Creating Institute and Branch...');
    await Institute.create({ _id: instituteId, name: 'Fuedevs School Academy' });
    await Branch.create({ _id: branchId, name: 'Main Campus NY' });

    // 4. Create Academic structure
    console.log('Creating Class and Subject...');
    await Class.create({
      _id: classId,
      name: 'Class 10-A',
      numericValue: 10,
      section: 'A',
      capacity: 40,
      instituteId,
      branchId
    });

    await Subject.create({
      _id: subjectId,
      name: 'Advanced Mathematics',
      code: 'MATH-401',
      type: 'Theory',
      classId,
      instituteId,
      branchId
    });

    // 5. Create Users (Password: password123)
    console.log('Creating Users (Student, Teacher, Admin)...');
    
    // Admin
    const adminUser = await User.create({
      name: 'Demo Admin',
      email: 'admin@school.com',
      password: 'password123',
      role: 'admin',
      instituteId,
      branchId
    });

    // Student
    const studentUser = await User.create({
      name: 'Demo Student',
      email: 'student@school.com',
      password: 'password123',
      role: 'student',
      instituteId,
      branchId
    });

    // Teacher
    const teacherUser = await User.create({
      name: 'Demo Teacher',
      email: 'teacher@school.com',
      password: 'password123',
      role: 'teacher',
      instituteId,
      branchId
    });

    // Parent
    await User.create({
      name: 'Demo Parent',
      email: 'parent@school.com',
      password: 'password123',
      role: 'parent',
      instituteId,
      branchId
    });

    // Accountant
    await User.create({
      name: 'Demo Accountant',
      email: 'accountant@school.com',
      password: 'password123',
      role: 'accountant',
      instituteId,
      branchId
    });

    // Librarian
    await User.create({
      name: 'Demo Librarian',
      email: 'librarian@school.com',
      password: 'password123',
      role: 'librarian',
      instituteId,
      branchId
    });

    // 6. Create Student & Teacher Profiles
    console.log('Creating Academic Profiles...');
    
    await Student.create({
      firstName: 'Demo',
      lastName: 'Student',
      studentId: 'STD-1001',
      email: 'student@school.com',
      phone: '+1 234 567 89',
      gender: 'Male',
      classId,
      admissionNumber: 'ADM-2026-001',
      fatherName: 'Mr. Malhotra',
      motherName: 'Mrs. Malhotra',
      address: '2/A New York, USA',
      instituteId,
      branchId
    });

    await Teacher.create({
      firstName: 'Demo',
      lastName: 'Teacher',
      employeeId: 'EMP-2002',
      email: 'teacher@school.com',
      phone: '+1 987 654 32',
      gender: 'Female',
      qualification: 'PhD in Mathematics',
      specialization: 'Calculus',
      department: 'Sciences',
      classIds: [classId],
      subjectIds: [subjectId],
      instituteId,
      branchId
    });

    console.log('Database Seeding Successful! 🌱');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
