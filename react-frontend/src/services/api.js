import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5002/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to attach JWT token and tenant scoping headers dynamically
api.interceptors.request.use(
  (config) => {
    // 1. JWT Authentication Token
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // 2. Tenant Scoping Headers (Multi-tenancy)
    const instituteId = localStorage.getItem('instituteId');
    const branchId = localStorage.getItem('branchId');
    
    const isValidObjectId = (id) => typeof id === 'string' && /^[0-9a-fA-F]{24}$/.test(id);
    
    const defaultInstituteId = '654321098765432109876543';
    const defaultBranchId = '654321098765432109876542';

    config.headers['x-institute-id'] = isValidObjectId(instituteId) ? instituteId : defaultInstituteId;
    config.headers['x-branch-id'] = isValidObjectId(branchId) ? branchId : defaultBranchId;

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth endpoints
export const authService = {
  login: async (credentials) => {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  },
  studentLogin: async (credentials) => {
    const response = await api.post('/student/v1/student-login', credentials);
    return response.data;
  },
  teacherLogin: async (credentials) => {
    const response = await api.post('/teacher/v1/teacher-login', credentials);
    return response.data;
  },
  signup: async (userData) => {
    const response = await api.post('/auth/signup', userData);
    return response.data;
  },
  getMe: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },
  updateProfile: async (profileData) => {
    const response = await api.post('/auth/profile-update', profileData);
    return response.data;
  },
};

// Student portal endpoints
export const studentService = {
  getProfile: async () => {
    const response = await api.get('/student/my-profile');
    return response.data;
  },
  getSubjects: async () => {
    const response = await api.get('/student/my-subjects');
    return response.data;
  },
  getRoutine: async () => {
    const response = await api.get('/student/class-routine');
    return response.data;
  },
  getAssignments: async () => {
    const response = await api.get('/student/my-assignment');
    return response.data;
  },
  submitAssignment: async (data) => {
    const response = await api.post(`/student/assignments-submit`, data);
    return response.data;
  },
  getAttendanceReport: async () => {
    const response = await api.get('/student/attendance-fine-report');
    return response.data;
  },
};

// Teacher portal endpoints
export const teacherService = {
  getProfile: async () => {
    const response = await api.get('/teacher/my-profile');
    return response.data;
  },
  getSchedule: async () => {
    const response = await api.get('/teacher/class-schedule');
    return response.data;
  },
  getAssignments: async () => {
    const response = await api.get('/teacher/assignments');
    return response.data;
  },
  createAssignment: async (assignmentData) => {
    const response = await api.post('/teacher/create-assignment', assignmentData);
    return response.data;
  },
  getStudents: async () => {
    const response = await api.get('/academic/students');
    return response.data;
  },
  getClasses: async () => {
    const response = await api.get('/academic/classes');
    return response.data;
  },
  submitBulkAttendance: async (attendanceRecords) => {
    const response = await api.post('/academic/attendance/bulk', { attendanceRecords });
    return response.data;
  },
};

// Public frontend data endpoints (Notice board, events, etc.)
export const frontendService = {
  getNotices: async () => {
    const response = await api.get('/frontend/notices');
    return response.data;
  },
  getEvents: async () => {
    const response = await api.get('/frontend/events');
    return response.data;
  },
  getWhyChooseUs: async () => {
    const response = await api.get('/frontend/why-choose-us');
    return response.data;
  },
  getTeachers: async () => {
    const response = await api.get('/frontend/teachers');
    return response.data;
  },
  getFaqs: async () => {
    const response = await api.get('/frontend/faq');
    return response.data;
  },
  getTestimonials: async () => {
    const response = await api.get('/frontend/testimonials');
    return response.data;
  },
};

// Admin portal endpoints for all 15+ backend modules
export const adminService = {
  // Academic Module
  getClasses: async () => {
    const response = await api.get('/academic/classes');
    return response.data;
  },
  createClass: async (data) => {
    const response = await api.post('/academic/classes', data);
    return response.data;
  },
  deleteClass: async (id) => {
    const response = await api.delete(`/academic/classes/${id}`);
    return response.data;
  },

  getSubjects: async () => {
    const response = await api.get('/academic/subjects');
    return response.data;
  },
  createSubject: async (data) => {
    const response = await api.post('/academic/subjects', data);
    return response.data;
  },
  deleteSubject: async (id) => {
    const response = await api.delete(`/academic/subjects/${id}`);
    return response.data;
  },

  getStudents: async () => {
    const response = await api.get('/academic/students');
    return response.data;
  },
  createStudent: async (data) => {
    const response = await api.post('/academic/students', data);
    return response.data;
  },
  deleteStudent: async (id) => {
    const response = await api.delete(`/academic/students/${id}`);
    return response.data;
  },

  getTeachers: async () => {
    const response = await api.get('/academic/teachers');
    return response.data;
  },
  createTeacher: async (data) => {
    const response = await api.post('/academic/teachers', data);
    return response.data;
  },
  deleteTeacher: async (id) => {
    const response = await api.delete(`/academic/teachers/${id}`);
    return response.data;
  },
  updateTeacher: async (id, data) => {
    const response = await api.put(`/academic/teachers/${id}`, data);
    return response.data;
  },

  getAttendance: async () => {
    const response = await api.get('/academic/attendance');
    return response.data;
  },
  recordAttendance: async (data) => {
    const response = await api.post('/academic/attendance', data);
    return response.data;
  },

  // Examination Module
  getExams: async () => {
    const response = await api.get('/examination/exams');
    return response.data;
  },
  createExam: async (data) => {
    const response = await api.post('/examination/exams', data);
    return response.data;
  },
  deleteExam: async (id) => {
    const response = await api.delete(`/examination/exams/${id}`);
    return response.data;
  },

  getResults: async () => {
    const response = await api.get('/examination/results');
    return response.data;
  },
  createResult: async (data) => {
    const response = await api.post('/examination/results', data);
    return response.data;
  },
  deleteResult: async (id) => {
    const response = await api.delete(`/examination/results/${id}`);
    return response.data;
  },

  // Finance & Accounting Modules
  getFees: async () => {
    const response = await api.get('/finance/fees');
    return response.data;
  },
  createFee: async (data) => {
    const response = await api.post('/finance/fees', data);
    return response.data;
  },
  deleteFee: async (id) => {
    const response = await api.delete(`/finance/fees/${id}`);
    return response.data;
  },

  getExpenses: async () => {
    const response = await api.get('/accounting/expenses');
    return response.data;
  },
  createExpense: async (data) => {
    const response = await api.post('/accounting/expenses', data);
    return response.data;
  },
  deleteExpense: async (id) => {
    const response = await api.delete(`/accounting/expenses/${id}`);
    return response.data;
  },

  // Payroll Module
  getSalaries: async () => {
    const response = await api.get('/payroll/salaries');
    return response.data;
  },
  createSalary: async (data) => {
    const response = await api.post('/payroll/salaries', data);
    return response.data;
  },
  deleteSalary: async (id) => {
    const response = await api.delete(`/payroll/salaries/${id}`);
    return response.data;
  },

  // Hostel Module
  getHostels: async () => {
    const response = await api.get('/hostel/hostels');
    return response.data;
  },
  createHostel: async (data) => {
    const response = await api.post('/hostel/hostels', data);
    return response.data;
  },
  deleteHostel: async (id) => {
    const response = await api.delete(`/hostel/hostels/${id}`);
    return response.data;
  },

  getRooms: async () => {
    const response = await api.get('/hostel/rooms');
    return response.data;
  },
  createRoom: async (data) => {
    const response = await api.post('/hostel/rooms', data);
    return response.data;
  },
  deleteRoom: async (id) => {
    const response = await api.delete(`/hostel/rooms/${id}`);
    return response.data;
  },

  // Library Module
  getBooks: async () => {
    const response = await api.get('/library/books');
    return response.data;
  },
  createBook: async (data) => {
    const response = await api.post('/library/books', data);
    return response.data;
  },
  deleteBook: async (id) => {
    const response = await api.delete(`/library/books/${id}`);
    return response.data;
  },

  getBookIssues: async () => {
    const response = await api.get('/library/issues');
    return response.data;
  },
  createBookIssue: async (data) => {
    const response = await api.post('/library/issues', data);
    return response.data;
  },
  deleteBookIssue: async (id) => {
    const response = await api.delete(`/library/issues/${id}`);
    return response.data;
  },

  // Transport Module
  getRoutes: async () => {
    const response = await api.get('/transport/routes');
    return response.data;
  },
  createRoute: async (data) => {
    const response = await api.post('/transport/routes', data);
    return response.data;
  },
  deleteRoute: async (id) => {
    const response = await api.delete(`/transport/routes/${id}`);
    return response.data;
  },

  // E-Learning Module
  getCourses: async () => {
    const response = await api.get('/elearning/courses');
    return response.data;
  },
  createCourse: async (data) => {
    const response = await api.post('/elearning/courses', data);
    return response.data;
  },
  deleteCourse: async (id) => {
    const response = await api.delete(`/elearning/courses/${id}`);
    return response.data;
  },

  // Question Bank Module
  getQuestions: async () => {
    const response = await api.get('/questions');
    return response.data;
  },
  createQuestion: async (data) => {
    const response = await api.post('/questions', data);
    return response.data;
  },
  deleteQuestion: async (id) => {
    const response = await api.delete(`/questions/${id}`);
    return response.data;
  },

  // Parent Module
  getParents: async () => {
    const response = await api.get('/parents');
    return response.data;
  },
  createParent: async (data) => {
    const response = await api.post('/parents', data);
    return response.data;
  },
  deleteParent: async (id) => {
    const response = await api.delete(`/parents/${id}`);
    return response.data;
  },

  // System Configuration Module
  getSettings: async () => {
    const response = await api.get('/config/settings');
    return response.data;
  },
  createSetting: async (data) => {
    const response = await api.post('/config/settings', data);
    return response.data;
  },
  deleteSetting: async (id) => {
    const response = await api.delete(`/config/settings/${id}`);
    return response.data;
  },

  // SMS Module
  getSms: async () => {
    const response = await api.get('/sms');
    return response.data;
  },
  sendSms: async (data) => {
    const response = await api.post('/sms', data);
    return response.data;
  },
  deleteSms: async (id) => {
    const response = await api.delete(`/sms/${id}`);
    return response.data;
  },

  // Gateways Module
  getGateways: async () => {
    const response = await api.get('/gateways');
    return response.data;
  },
  createGateway: async (data) => {
    const response = await api.post('/gateways', data);
    return response.data;
  },
  deleteGateway: async (id) => {
    const response = await api.delete(`/gateways/${id}`);
    return response.data;
  },

  // Frontend Articles Module
  getArticles: async () => {
    const response = await api.get('/frontend/articles');
    return response.data;
  },
  createArticle: async (data) => {
    const response = await api.post('/frontend/articles', data);
    return response.data;
  },
  deleteArticle: async (id) => {
    const response = await api.delete(`/frontend/articles/${id}`);
    return response.data;
  },

  // Layout & Certificates Module
  getCertificates: async () => {
    const response = await api.get('/certificates');
    return response.data;
  },
  createCertificate: async (data) => {
    const response = await api.post('/certificates', data);
    return response.data;
  },
  deleteCertificate: async (id) => {
    const response = await api.delete(`/certificates/${id}`);
    return response.data;
  },
};

export default api;
