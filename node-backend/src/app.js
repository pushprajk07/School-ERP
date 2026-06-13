const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const errorHandler = require('./middleware/errorHandler');
const tenantScoping = require('./middleware/tenant');

// Module routes
const academicRoutes = require('./modules/Academic/routes');
const examinationRoutes = require('./modules/Examination/routes');
const financeRoutes = require('./modules/Finance/routes');
const accountingRoutes = require('./modules/Accounting/routes');
const hostelRoutes = require('./modules/Hostel/routes');
const libraryRoutes = require('./modules/Library/routes');
const transportRoutes = require('./modules/Transport/routes');
const payrollRoutes = require('./modules/Payroll/routes');
const elearningRoutes = require('./modules/Elearning/routes');
const questionBankRoutes = require('./modules/QuestionBank/routes');
const parentModuleRoutes = require('./modules/ParentModule/routes');
const systemConfigRoutes = require('./modules/SystemConfiguration/routes');
const smsRoutes = require('./modules/SMS/routes');
const gatewayRoutes = require('./modules/Gateways/routes');
const frontendRoutes = require('./modules/Frontend/routes');
const layoutCertRoutes = require('./modules/LayoutCert/routes');
const studentRoutes = require('./modules/Student/routes');
const teacherRoutes = require('./modules/Teacher/routes');

const app = express();

// Middleware
app.use(cors({
  origin: process.env.CORS_ORIGIN || '*',
  credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use((req, res, next) => {
  console.log(`[REQUEST] ${req.method} ${req.url} - Body:`, JSON.stringify(req.body));
  next();
});
app.use(tenantScoping);

// Routes
app.use('/api/auth', authRoutes);

// Module Routes
app.use('/api/academic', academicRoutes);
app.use('/api/examination', examinationRoutes);
app.use('/api/finance', financeRoutes);
app.use('/api/accounting', accountingRoutes);
app.use('/api/hostel', hostelRoutes);
app.use('/api/library', libraryRoutes);
app.use('/api/transport', transportRoutes);
app.use('/api/payroll', payrollRoutes);
app.use('/api/elearning', elearningRoutes);
app.use('/api/questions', questionBankRoutes);
app.use('/api/parents', parentModuleRoutes);
app.use('/api/config', systemConfigRoutes);
app.use('/api/sms', smsRoutes);
app.use('/api/gateways', gatewayRoutes);
app.use('/api/frontend', frontendRoutes);
app.use('/api/certificates', layoutCertRoutes);
app.use('/api/student', studentRoutes);
app.use('/api/teacher', teacherRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

// Error handling middleware
app.use(errorHandler);

module.exports = app;
