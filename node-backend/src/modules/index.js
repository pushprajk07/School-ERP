/**
 * Module Index - School ERP Modules
 * This file lists all available modules and their endpoints
 */

const modules = {
  academic: {
    name: 'Academic',
    description: 'Classes, Subjects, Students, Teachers, Attendance',
    baseUrl: '/api/academic',
    endpoints: {
      classes: '/classes',
      subjects: '/subjects',
      students: '/students',
      attendance: '/attendance',
      teachers: '/teachers',
    },
  },
  examination: {
    name: 'Examination',
    description: 'Exams and Results Management',
    baseUrl: '/api/examination',
    endpoints: {
      exams: '/exams',
      results: '/results',
    },
  },
  finance: {
    name: 'Finance',
    description: 'Fee Management',
    baseUrl: '/api/finance',
    endpoints: {
      fees: '/fees',
    },
  },
  accounting: {
    name: 'Accounting',
    description: 'Expense Management',
    baseUrl: '/api/accounting',
    endpoints: {
      expenses: '/expenses',
    },
  },
  hostel: {
    name: 'Hostel',
    description: 'Hostel and Room Management',
    baseUrl: '/api/hostel',
    endpoints: {
      hostels: '/hostels',
      rooms: '/rooms',
    },
  },
  library: {
    name: 'Library',
    description: 'Book and Issue Management',
    baseUrl: '/api/library',
    endpoints: {
      bookCategories: '/book-categories',
      books: '/books',
      issues: '/issues',
      booksIssue: '/books-issue',
      booksReturn: '/books-return',
      booksIssueReports: '/books-issue-reports',
    },
  },
  transport: {
    name: 'Transport',
    description: 'Transport Routes Management',
    baseUrl: '/api/transport',
    endpoints: {
      routes: '/routes',
    },
  },
  payroll: {
    name: 'Payroll',
    description: 'Salary Management',
    baseUrl: '/api/payroll',
    endpoints: {
      salaries: '/salaries',
    },
  },
  elearning: {
    name: 'E-Learning',
    description: 'Online Courses',
    baseUrl: '/api/elearning',
    endpoints: {
      courses: '/courses',
    },
  },
  questionBank: {
    name: 'Question Bank',
    description: 'Questions Management',
    baseUrl: '/api/questions',
    endpoints: {
      questions: '/questions',
    },
  },
  parentModule: {
    name: 'Parent Module',
    description: 'Parent Information',
    baseUrl: '/api/parents',
    endpoints: {
      parents: '/parents',
    },
  },
  systemConfiguration: {
    name: 'System Configuration',
    description: 'System Settings',
    baseUrl: '/api/config',
    endpoints: {
      settings: '/settings',
    },
  },
  sms: {
    name: 'SMS',
    description: 'SMS Management',
    baseUrl: '/api/sms',
    endpoints: {
      sms: '/sms',
    },
  },
  gateways: {
    name: 'Gateways',
    description: 'Payment & SMS Gateways',
    baseUrl: '/api/gateways',
    endpoints: {
      gateways: '/gateways',
    },
  },
  frontend: {
    name: 'Frontend',
    description: 'Public Website Articles',
    baseUrl: '/api/frontend',
    endpoints: {
      articles: '/articles',
    },
  },
  layoutCert: {
    name: 'Certificates',
    description: 'Certificate Management',
    baseUrl: '/api/certificates',
    endpoints: {
      certificates: '/certificates',
    },
  },
};

module.exports = modules;
