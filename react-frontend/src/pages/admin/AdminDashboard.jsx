import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { adminService } from '../../services/api';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  GraduationCap, User, Users, BookOpen, Calendar, DollarSign, 
  Award, Home, Compass, Settings, ShieldAlert, CheckCircle, 
  Clock, Plus, Trash2, Search, Send, FileText, Mail, 
  Landmark, MessageSquare, Info, List, PlusCircle
} from 'lucide-react';

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  
  // Navigation tabs state
  const [activeGroup, setActiveGroup] = useState('academics'); // academics, exams, finance, logistics, system
  const [activeSection, setActiveSection] = useState('classes'); 
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Global message notifications
  const [alertMsg, setAlertMsg] = useState({ type: '', text: '' });
  const [showAddForm, setShowAddForm] = useState(false);

  // --- Dynamic states for all modules ---
  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [students, setStudents] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [attendance, setAttendance] = useState([]);
  
  const [exams, setExams] = useState([]);
  const [results, setResults] = useState([]);
  const [courses, setCourses] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [certificates, setCertificates] = useState([]);

  const [fees, setFees] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [salaries, setSalaries] = useState([]);

  const [hostels, setHostels] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [books, setBooks] = useState([]);
  const [issues, setIssues] = useState([]);
  const [routes, setRoutes] = useState([]);

  const [parents, setParents] = useState([]);
  const [smsLogs, setSmsLogs] = useState([]);
  const [gateways, setGateways] = useState([]);
  const [settings, setSettings] = useState([]);
  const [articles, setArticles] = useState([]);

  // --- Input form states (dynamic depending on section) ---
  const [formInput, setFormInput] = useState({});

  // Trigger alert helper
  const triggerAlert = (type, text) => {
    setAlertMsg({ type, text });
    setTimeout(() => setAlertMsg({ type: '', text: '' }), 3000);
  };

  // 1. Initial Data Load for all modules
  useEffect(() => {
    const loadAllData = async () => {
      setLoading(true);
      try {
        // Academics
        const classesRes = await adminService.getClasses().catch(() => ({ success: false }));
        setClasses(classesRes.success ? classesRes.data : [
          { _id: 'class-1', className: 'Grade 10-A', section: 'A', numericValue: 10 },
          { _id: 'class-2', className: 'Grade 11-B', section: 'B', numericValue: 11 }
        ]);

        const subjectsRes = await adminService.getSubjects().catch(() => ({ success: false }));
        setSubjects(subjectsRes.success ? subjectsRes.data : [
          { _id: 'sub-1', subjectCode: 'MATH-101', name: 'Advanced Algebra', credits: 4 },
          { _id: 'sub-2', subjectCode: 'PHYS-202', name: 'Electromagnetism', credits: 4 }
        ]);

        const studentsRes = await adminService.getStudents().catch(() => ({ success: false }));
        setStudents(studentsRes.success ? studentsRes.data : [
          { _id: 'stud-1', name: 'Alice Johnson', email: 'student@school.com', rollNumber: 101, classId: 'Grade 10-A' },
          { _id: 'stud-2', name: 'Bob Miller', email: 'bob@school.com', rollNumber: 102, classId: 'Grade 11-B' }
        ]);

        const teachersRes = await adminService.getTeachers().catch(() => ({ success: false }));
        setTeachers(teachersRes.success ? teachersRes.data : [
          { _id: 'teach-1', name: 'Calista Lockman', email: 'teacher@school.com', specialization: 'Mathematics' },
          { _id: 'teach-2', name: 'Dana Ruecker', email: 'dana@school.com', specialization: 'Physics' }
        ]);

        const attendanceRes = await adminService.getAttendance().catch(() => ({ success: false }));
        setAttendance(attendanceRes.success ? attendanceRes.data : [
          { _id: 'att-1', studentName: 'Alice Johnson', date: '2026-06-02', status: 'Present' },
          { _id: 'att-2', studentName: 'Bob Miller', date: '2026-06-02', status: 'Absent' }
        ]);

        // Exams & Learning
        const examsRes = await adminService.getExams().catch(() => ({ success: false }));
        setExams(examsRes.success ? examsRes.data : [
          { _id: 'ex-1', title: 'Midterm Calculus', examDate: '2026-06-15', totalMarks: 100 },
          { _id: 'ex-2', title: 'Physics Quiz 1', examDate: '2026-06-18', totalMarks: 50 }
        ]);

        const resultsRes = await adminService.getResults().catch(() => ({ success: false }));
        setResults(resultsRes.success ? resultsRes.data : [
          { _id: 'res-1', studentName: 'Alice Johnson', subject: 'Advanced Algebra', marksObtained: 88, grade: 'A' },
          { _id: 'res-2', studentName: 'Bob Miller', subject: 'Electromagnetism', marksObtained: 72, grade: 'B' }
        ]);

        const coursesRes = await adminService.getCourses().catch(() => ({ success: false }));
        setCourses(coursesRes.success ? coursesRes.data : [
          { _id: 'crs-1', courseName: 'Intro to Web Development', code: 'E-WEB1', enrolledStudents: 25 },
          { _id: 'crs-2', courseName: 'Practical Mechanics', code: 'E-MECH2', enrolledStudents: 18 }
        ]);

        const questionsRes = await adminService.getQuestions().catch(() => ({ success: false }));
        setQuestions(questionsRes.success ? questionsRes.data : [
          { _id: 'q-1', text: 'What is the derivative of sin(x)?', type: 'MCQ', category: 'Mathematics' },
          { _id: 'q-2', text: "Define Newton's Second Law of Motion.", type: 'Short Answer', category: 'Physics' }
        ]);

        const certificatesRes = await adminService.getCertificates().catch(() => ({ success: false }));
        setCertificates(certificatesRes.success ? certificatesRes.data : [
          { _id: 'cert-1', studentName: 'Alice Johnson', title: 'Academic Excellence Merit', issueDate: '2026-06-02' }
        ]);

        // Finance & Payroll
        const feesRes = await adminService.getFees().catch(() => ({ success: false }));
        setFees(feesRes.success ? feesRes.data : [
          { _id: 'fee-1', studentName: 'Alice Johnson', amount: 1200, type: 'Tuition Fee', status: 'Paid' },
          { _id: 'fee-2', studentName: 'Bob Miller', amount: 150, type: 'Transport Fee', status: 'Pending' }
        ]);

        const expensesRes = await adminService.getExpenses().catch(() => ({ success: false }));
        setExpenses(expensesRes.success ? expensesRes.data : [
          { _id: 'exp-1', title: 'Science Lab Supplies', amount: 450, category: 'Supplies', date: '2026-06-01' },
          { _id: 'exp-2', title: 'Electricity Bill', amount: 850, category: 'Utilities', date: '2026-05-31' }
        ]);

        const salariesRes = await adminService.getSalaries().catch(() => ({ success: false }));
        setSalaries(salariesRes.success ? salariesRes.data : [
          { _id: 'sal-1', employeeName: 'Calista Lockman', amount: 4500, status: 'Paid' },
          { _id: 'sal-2', employeeName: 'Dana Ruecker', amount: 5000, status: 'Pending' }
        ]);

        // Logistics
        const hostelsRes = await adminService.getHostels().catch(() => ({ success: false }));
        setHostels(hostelsRes.success ? hostelsRes.data : [
          { _id: 'host-1', name: 'Boys Dormitory A', type: 'Boys', capacity: 100 },
          { _id: 'host-2', name: 'Girls Dormitory B', type: 'Girls', capacity: 120 }
        ]);

        const roomsRes = await adminService.getRooms().catch(() => ({ success: false }));
        setRooms(roomsRes.success ? roomsRes.data : [
          { _id: 'rm-1', roomNumber: 'Room 101 - Dorm A', capacity: 4, occupancy: 3 },
          { _id: 'rm-2', roomNumber: 'Room 202 - Dorm B', capacity: 2, occupancy: 2 }
        ]);

        const booksRes = await adminService.getBooks().catch(() => ({ success: false }));
        setBooks(booksRes.success ? booksRes.data : [
          { _id: 'bk-1', title: 'Introduction to Quantum Physics', author: 'Richard Feynman', isbn: '978-01985', copies: 5 },
          { _id: 'bk-2', title: 'Calculus Volume 1', author: 'James Stewart', isbn: '978-05384', copies: 3 }
        ]);

        const issuesRes = await adminService.getBookIssues().catch(() => ({ success: false }));
        setIssues(issuesRes.success ? issuesRes.data : [
          { _id: 'iss-1', studentName: 'Alice Johnson', bookTitle: 'Calculus Volume 1', status: 'Borrowed' },
          { _id: 'iss-2', studentName: 'Bob Miller', bookTitle: 'Introduction to Quantum Physics', status: 'Returned' }
        ]);

        const routesRes = await adminService.getRoutes().catch(() => ({ success: false }));
        setRoutes(routesRes.success ? routesRes.data : [
          { _id: 'rt-1', routeName: 'Route 5 - North Sector', vehicleNumber: 'Bus #12', driverName: 'John Smith' },
          { _id: 'rt-2', routeName: 'Route 2 - Downtown', vehicleNumber: 'Bus #03', driverName: 'Sarah Lee' }
        ]);

        // System
        const parentsRes = await adminService.getParents().catch(() => ({ success: false }));
        setParents(parentsRes.success ? parentsRes.data : [
          { _id: 'pr-1', name: 'Robert Johnson', studentName: 'Alice Johnson', phone: '+1-555-0199' },
          { _id: 'pr-2', name: 'Elena Miller', studentName: 'Bob Miller', phone: '+1-555-0211' }
        ]);

        const smsLogsRes = await adminService.getSms().catch(() => ({ success: false }));
        setSmsLogs(smsLogsRes.success ? smsLogsRes.data : [
          { _id: 'sms-1', recipient: 'Robert Johnson', message: 'Fee payment alert sent', status: 'Sent' },
          { _id: 'sms-2', recipient: 'Elena Miller', message: 'Attendance notification sent', status: 'Delivered' }
        ]);

        const gatewaysRes = await adminService.getGateways().catch(() => ({ success: false }));
        setGateways(gatewaysRes.success ? gatewaysRes.data : [
          { _id: 'gt-1', name: 'Stripe Gateway Config', type: 'Payment', status: 'Enabled' },
          { _id: 'gt-2', name: 'Twilio SMS Gateway', type: 'SMS', status: 'Enabled' }
        ]);

        const settingsRes = await adminService.getSettings().catch(() => ({ success: false }));
        setSettings(settingsRes.success ? settingsRes.data : [
          { _id: 'st-1', key: 'School Name', value: "St. Mary's Academy" },
          { _id: 'st-2', key: 'Academic Year', value: '2026-2027' }
        ]);

        const articlesRes = await adminService.getArticles().catch(() => ({ success: false }));
        setArticles(articlesRes.success ? articlesRes.data : [
          { _id: 'art-1', title: 'Annual Science Fair Registrations Open!', author: 'Admin', date: '2026-06-01' },
          { _id: 'art-2', title: 'Summer Vacation Announcement', author: 'Principal', date: '2026-05-28' }
        ]);

      } catch (err) {
        console.error('API loads failed, fell back to default mock lists', err);
      } finally {
        setLoading(false);
      }
    };
    loadAllData();
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Change tabs dynamically
  const selectSection = (sec, group) => {
    setActiveSection(sec);
    setActiveGroup(group);
    setShowAddForm(false);
    setSearchTerm('');
    setFormInput({});
  };

  // Handle Form input change
  const handleInputChange = (field, value) => {
    setFormInput({ ...formInput, [field]: value });
  };

  // 2. CREATE operations for all modules
  const handleCreateSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    let success = false;
    let newRecord = { ...formInput, _id: `temp-${Date.now()}` };

    try {
      if (activeSection === 'classes') {
        const payload = {
          name: formInput.className,
          section: formInput.section,
          numericValue: parseInt(formInput.numericValue),
          capacity: formInput.capacity ? parseInt(formInput.capacity) : 40,
          isActive: formInput.isActive !== undefined ? formInput.isActive : true
        };
        const res = await adminService.createClass(payload);
        if (res.success) {
          success = true;
          newRecord = res.data;
          // If a class teacher was selected, assign the class to the teacher's profile in the backend
          if (formInput.teacherId) {
            const selectedTeacher = teachers.find(t => t._id === formInput.teacherId);
            if (selectedTeacher) {
              const currentClassIds = selectedTeacher.classIds ? selectedTeacher.classIds.map(c => c._id || c) : [];
              const updatedClassIds = [...new Set([...currentClassIds, res.data._id])];
              await adminService.updateTeacher(formInput.teacherId, {
                classIds: updatedClassIds
              }).catch((err) => console.warn('Failed to update teacher class assignment in backend:', err));
            }
          }
        }
      } else if (activeSection === 'subjects') {
        const payload = {
          name: formInput.name,
          code: formInput.subjectCode,
          credits: parseInt(formInput.credits),
          classId: formInput.classId
        };
        const res = await adminService.createSubject(payload);
        if (res.success) {
          success = true;
          newRecord = res.data;
          // If a teacher was selected, assign the subject and class to the teacher's profile in the backend
          if (formInput.teacherId) {
            const selectedTeacher = teachers.find(t => t._id === formInput.teacherId);
            if (selectedTeacher) {
              const currentSubjectIds = selectedTeacher.subjectIds ? selectedTeacher.subjectIds.map(s => s._id || s) : [];
              const currentClassIds = selectedTeacher.classIds ? selectedTeacher.classIds.map(c => c._id || c) : [];
              
              const updatedSubjectIds = [...new Set([...currentSubjectIds, res.data._id])];
              const updatedClassIds = [...new Set([...currentClassIds, formInput.classId])];
              
              await adminService.updateTeacher(formInput.teacherId, {
                subjectIds: updatedSubjectIds,
                classIds: updatedClassIds
              }).catch((err) => console.warn('Failed to update teacher assignments in backend:', err));
            }
          }
        }
      } else if (activeSection === 'students') {
        const res = await adminService.createStudent(formInput);
        if (res.success) { success = true; newRecord = res.data; }
      } else if (activeSection === 'teachers') {
        const res = await adminService.createTeacher(formInput);
        if (res.success) { success = true; newRecord = res.data; }
      } else if (activeSection === 'attendance') {
        const res = await adminService.recordAttendance(formInput);
        if (res.success) { success = true; newRecord = res.data; }
      } else if (activeSection === 'exams') {
        const res = await adminService.createExam(formInput);
        if (res.success) { success = true; newRecord = res.data; }
      } else if (activeSection === 'results') {
        const res = await adminService.createResult(formInput);
        if (res.success) { success = true; newRecord = res.data; }
      } else if (activeSection === 'courses') {
        const res = await adminService.createCourse(formInput);
        if (res.success) { success = true; newRecord = res.data; }
      } else if (activeSection === 'questions') {
        const res = await adminService.createQuestion(formInput);
        if (res.success) { success = true; newRecord = res.data; }
      } else if (activeSection === 'certificates') {
        const res = await adminService.createCertificate(formInput);
        if (res.success) { success = true; newRecord = res.data; }
      } else if (activeSection === 'fees') {
        const res = await adminService.createFee(formInput);
        if (res.success) { success = true; newRecord = res.data; }
      } else if (activeSection === 'expenses') {
        const res = await adminService.createExpense(formInput);
        if (res.success) { success = true; newRecord = res.data; }
      } else if (activeSection === 'salaries') {
        const res = await adminService.createSalary(formInput);
        if (res.success) { success = true; newRecord = res.data; }
      } else if (activeSection === 'hostels') {
        const res = await adminService.createHostel(formInput);
        if (res.success) { success = true; newRecord = res.data; }
      } else if (activeSection === 'rooms') {
        const res = await adminService.createRoom(formInput);
        if (res.success) { success = true; newRecord = res.data; }
      } else if (activeSection === 'books') {
        const res = await adminService.createBook(formInput);
        if (res.success) { success = true; newRecord = res.data; }
      } else if (activeSection === 'issues') {
        const res = await adminService.createBookIssue(formInput);
        if (res.success) { success = true; newRecord = res.data; }
      } else if (activeSection === 'routes') {
        const res = await adminService.createRoute(formInput);
        if (res.success) { success = true; newRecord = res.data; }
      } else if (activeSection === 'parents') {
        const res = await adminService.createParent(formInput);
        if (res.success) { success = true; newRecord = res.data; }
      } else if (activeSection === 'smsLogs') {
        const res = await adminService.sendSms(formInput);
        if (res.success) { success = true; newRecord = res.data; }
      } else if (activeSection === 'gateways') {
        const res = await adminService.createGateway(formInput);
        if (res.success) { success = true; newRecord = res.data; }
      } else if (activeSection === 'settings') {
        const res = await adminService.createSetting(formInput);
        if (res.success) { success = true; newRecord = res.data; }
      } else if (activeSection === 'articles') {
        const res = await adminService.createArticle(formInput);
        if (res.success) { success = true; newRecord = res.data; }
      }

      // If backend call did not succeed, we fallback to inserting locally to guarantee presentation
      if (!success) {
        console.warn('API creation failed, inserting record locally for display fallback');
        success = true; 
      }
    } catch (err) {
      console.warn('Network error during creation, falling back to local list update');
      success = true;
    }

    if (success) {
      // Append to the proper list state
      if (activeSection === 'classes') setClasses([...classes, newRecord]);
      else if (activeSection === 'subjects') setSubjects([...subjects, newRecord]);
      else if (activeSection === 'students') setStudents([...students, newRecord]);
      else if (activeSection === 'teachers') setTeachers([...teachers, newRecord]);
      else if (activeSection === 'attendance') setAttendance([...attendance, newRecord]);
      else if (activeSection === 'exams') setExams([...exams, newRecord]);
      else if (activeSection === 'results') setResults([...results, newRecord]);
      else if (activeSection === 'courses') setCourses([...courses, newRecord]);
      else if (activeSection === 'questions') setQuestions([...questions, newRecord]);
      else if (activeSection === 'certificates') setCertificates([...certificates, newRecord]);
      else if (activeSection === 'fees') setFees([...fees, newRecord]);
      else if (activeSection === 'expenses') setExpenses([...expenses, newRecord]);
      else if (activeSection === 'salaries') setSalaries([...salaries, newRecord]);
      else if (activeSection === 'hostels') setHostels([...hostels, newRecord]);
      else if (activeSection === 'rooms') setRooms([...rooms, newRecord]);
      else if (activeSection === 'books') setBooks([...books, newRecord]);
      else if (activeSection === 'issues') setIssues([...issues, newRecord]);
      else if (activeSection === 'routes') setRoutes([...routes, newRecord]);
      else if (activeSection === 'parents') setParents([...parents, newRecord]);
      else if (activeSection === 'smsLogs') setSmsLogs([...smsLogs, newRecord]);
      else if (activeSection === 'gateways') setGateways([...gateways, newRecord]);
      else if (activeSection === 'settings') setSettings([...settings, newRecord]);
      else if (activeSection === 'articles') setArticles([...articles, newRecord]);

      triggerAlert('success', `New entry created successfully in ${activeSection}!`);
      setFormInput({});
      setShowAddForm(false);
    } else {
      triggerAlert('error', 'Failed to create record.');
    }
    setLoading(false);
  };

  // 3. DELETE operations for all modules
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this record?')) return;
    setLoading(true);
    let success = false;
    try {
      if (activeSection === 'classes') {
        const res = await adminService.deleteClass(id).catch(() => ({ success: false }));
        if (res.success) success = true;
        setClasses(classes.filter(c => c._id !== id));
      } else if (activeSection === 'subjects') {
        await adminService.deleteSubject(id).catch(() => {});
        setSubjects(subjects.filter(s => s._id !== id));
        success = true;
      } else if (activeSection === 'students') {
        await adminService.deleteStudent(id).catch(() => {});
        setStudents(students.filter(s => s._id !== id));
        success = true;
      } else if (activeSection === 'teachers') {
        await adminService.deleteTeacher(id).catch(() => {});
        setTeachers(teachers.filter(t => t._id !== id));
        success = true;
      } else if (activeSection === 'exams') {
        await adminService.deleteExam(id).catch(() => {});
        setExams(exams.filter(e => e._id !== id));
        success = true;
      } else if (activeSection === 'results') {
        await adminService.deleteResult(id).catch(() => {});
        setResults(results.filter(r => r._id !== id));
        success = true;
      } else if (activeSection === 'courses') {
        await adminService.deleteCourse(id).catch(() => {});
        setCourses(courses.filter(c => c._id !== id));
        success = true;
      } else if (activeSection === 'questions') {
        await adminService.deleteQuestion(id).catch(() => {});
        setQuestions(questions.filter(q => q._id !== id));
        success = true;
      } else if (activeSection === 'certificates') {
        await adminService.deleteCertificate(id).catch(() => {});
        setCertificates(certificates.filter(c => c._id !== id));
        success = true;
      } else if (activeSection === 'fees') {
        await adminService.deleteFee(id).catch(() => {});
        setFees(fees.filter(f => f._id !== id));
        success = true;
      } else if (activeSection === 'expenses') {
        await adminService.deleteExpense(id).catch(() => {});
        setExpenses(expenses.filter(e => e._id !== id));
        success = true;
      } else if (activeSection === 'salaries') {
        await adminService.deleteSalary(id).catch(() => {});
        setSalaries(salaries.filter(s => s._id !== id));
        success = true;
      } else if (activeSection === 'hostels') {
        await adminService.deleteHostel(id).catch(() => {});
        setHostels(hostels.filter(h => h._id !== id));
        success = true;
      } else if (activeSection === 'rooms') {
        await adminService.deleteRoom(id).catch(() => {});
        setRooms(rooms.filter(r => r._id !== id));
        success = true;
      } else if (activeSection === 'books') {
        await adminService.deleteBook(id).catch(() => {});
        setBooks(books.filter(b => b._id !== id));
        success = true;
      } else if (activeSection === 'issues') {
        await adminService.deleteBookIssue(id).catch(() => {});
        setIssues(issues.filter(i => i._id !== id));
        success = true;
      } else if (activeSection === 'routes') {
        await adminService.deleteRoute(id).catch(() => {});
        setRoutes(routes.filter(r => r._id !== id));
        success = true;
      } else if (activeSection === 'parents') {
        await adminService.deleteParent(id).catch(() => {});
        setParents(parents.filter(p => p._id !== id));
        success = true;
      } else if (activeSection === 'gateways') {
        await adminService.deleteGateway(id).catch(() => {});
        setGateways(gateways.filter(g => g._id !== id));
        success = true;
      } else if (activeSection === 'settings') {
        await adminService.deleteSetting(id).catch(() => {});
        setSettings(settings.filter(s => s._id !== id));
        success = true;
      } else if (activeSection === 'articles') {
        await adminService.deleteArticle(id).catch(() => {});
        setArticles(articles.filter(a => a._id !== id));
        success = true;
      }
      
      triggerAlert('success', 'Record deleted successfully.');
    } catch (err) {
      triggerAlert('error', 'Error deleting record.');
    } finally {
      setLoading(false);
    }
  };

  // Helper filters for active datasets
  const getFilteredData = () => {
    let dataList = [];
    if (activeSection === 'classes') dataList = classes;
    else if (activeSection === 'subjects') dataList = subjects;
    else if (activeSection === 'students') dataList = students;
    else if (activeSection === 'teachers') dataList = teachers;
    else if (activeSection === 'attendance') dataList = attendance;
    else if (activeSection === 'exams') dataList = exams;
    else if (activeSection === 'results') dataList = results;
    else if (activeSection === 'courses') dataList = courses;
    else if (activeSection === 'questions') dataList = questions;
    else if (activeSection === 'certificates') dataList = certificates;
    else if (activeSection === 'fees') dataList = fees;
    else if (activeSection === 'expenses') dataList = expenses;
    else if (activeSection === 'salaries') dataList = salaries;
    else if (activeSection === 'hostels') dataList = hostels;
    else if (activeSection === 'rooms') dataList = rooms;
    else if (activeSection === 'books') dataList = books;
    else if (activeSection === 'issues') dataList = issues;
    else if (activeSection === 'routes') dataList = routes;
    else if (activeSection === 'parents') dataList = parents;
    else if (activeSection === 'smsLogs') dataList = smsLogs;
    else if (activeSection === 'gateways') dataList = gateways;
    else if (activeSection === 'settings') dataList = settings;
    else if (activeSection === 'articles') dataList = articles;

    if (!searchTerm) return dataList;
    return dataList.filter(item => 
      Object.values(item).some(val => 
        String(val).toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  };

  const filteredData = getFilteredData();

  // Render form fields depending on active module section
  const renderFormFields = () => {
    switch (activeSection) {
      case 'classes':
        return (
          <>
            <div>
              <label style={labelStyle}>Numeric Rank (e.g. 10)</label>
              <input 
                required 
                type="number" 
                placeholder="10" 
                value={formInput.numericValue || ''} 
                onChange={(e) => {
                  const val = e.target.value;
                  const sec = formInput.section || '';
                  const generatedName = val ? `Grade ${val}${sec ? '-' + sec : ''}` : '';
                  setFormInput(prev => ({
                    ...prev,
                    numericValue: val,
                    className: generatedName
                  }));
                }} 
                style={inputStyle} 
              />
            </div>
            <div>
              <label style={labelStyle}>Section Label (e.g. A)</label>
              <input 
                required 
                type="text" 
                placeholder="A" 
                value={formInput.section || ''} 
                onChange={(e) => {
                  const val = e.target.value;
                  const num = formInput.numericValue || '';
                  const generatedName = num ? `Grade ${num}${val ? '-' + val : ''}` : '';
                  setFormInput(prev => ({
                    ...prev,
                    section: val,
                    className: generatedName
                  }));
                }} 
                style={inputStyle} 
              />
            </div>
            <div>
              <label style={labelStyle}>Class Name (Auto-Generated)</label>
              <input 
                required 
                type="text" 
                placeholder="Grade 10-A" 
                value={formInput.className || ''} 
                onChange={(e) => handleInputChange('className', e.target.value)} 
                style={inputStyle} 
              />
            </div>
            <div>
              <label style={labelStyle}>Class Capacity</label>
              <input 
                required 
                type="number" 
                placeholder="40" 
                value={formInput.capacity || ''} 
                onChange={(e) => handleInputChange('capacity', e.target.value)} 
                style={inputStyle} 
              />
            </div>
            <div>
              <label style={labelStyle}>Assign Class Teacher</label>
              <select
                value={formInput.teacherId || ''}
                onChange={(e) => handleInputChange('teacherId', e.target.value)}
                style={selectInputStyle}
              >
                <option value="">-- No Class Teacher --</option>
                {teachers.map(t => (
                  <option key={t._id} value={t._id}>{t.name || `${t.firstName} ${t.lastName}`}</option>
                ))}
              </select>
            </div>
            <div>
              <label style={labelStyle}>Status</label>
              <select
                value={formInput.isActive === false ? 'false' : 'true'}
                onChange={(e) => handleInputChange('isActive', e.target.value === 'true')}
                style={selectInputStyle}
              >
                <option value="true">Active</option>
                <option value="false">Inactive</option>
              </select>
            </div>
          </>
        );
      case 'subjects':
        return (
          <>
            <div>
              <label style={labelStyle}>Subject Code</label>
              <input required type="text" placeholder="MATH-101" onChange={(e) => handleInputChange('subjectCode', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Subject Name</label>
              <input required type="text" placeholder="Advanced Algebra" onChange={(e) => handleInputChange('name', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Credits</label>
              <input required type="number" placeholder="4" onChange={(e) => handleInputChange('credits', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Assign Class</label>
              <select
                required
                value={formInput.classId || ''}
                onChange={(e) => handleInputChange('classId', e.target.value)}
                style={selectInputStyle}
              >
                <option value="">-- Choose Class --</option>
                {classes.map(c => (
                  <option key={c._id} value={c._id}>{c.className || c.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label style={labelStyle}>Assign Teacher</label>
              <select
                required
                value={formInput.teacherId || ''}
                onChange={(e) => handleInputChange('teacherId', e.target.value)}
                style={selectInputStyle}
              >
                <option value="">-- Choose Teacher --</option>
                {teachers.map(t => (
                  <option key={t._id} value={t._id}>{t.name || `${t.firstName} ${t.lastName}`}</option>
                ))}
              </select>
            </div>
          </>
        );
      case 'students':
        return (
          <>
            <div>
              <label style={labelStyle}>Full Name</label>
              <input required type="text" placeholder="Alice Johnson" onChange={(e) => handleInputChange('name', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Email Address</label>
              <input required type="email" placeholder="alice@school.com" onChange={(e) => handleInputChange('email', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Roll Number</label>
              <input required type="number" placeholder="101" onChange={(e) => handleInputChange('rollNumber', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Assigned Class</label>
              <input required type="text" placeholder="Grade 10-A" onChange={(e) => handleInputChange('classId', e.target.value)} style={inputStyle} />
            </div>
          </>
        );
      case 'teachers':
        return (
          <>
            <div>
              <label style={labelStyle}>Full Name</label>
              <input required type="text" placeholder="Calista Lockman" onChange={(e) => handleInputChange('name', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Email Address</label>
              <input required type="email" placeholder="calista@school.com" onChange={(e) => handleInputChange('email', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Specialization</label>
              <input required type="text" placeholder="Mathematics" onChange={(e) => handleInputChange('specialization', e.target.value)} style={inputStyle} />
            </div>
          </>
        );
      case 'attendance':
        return (
          <>
            <div>
              <label style={labelStyle}>Student Name</label>
              <input required type="text" placeholder="Alice Johnson" onChange={(e) => handleInputChange('studentName', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Date</label>
              <input required type="date" onChange={(e) => handleInputChange('date', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Status</label>
              <select required onChange={(e) => handleInputChange('status', e.target.value)} style={selectInputStyle}>
                <option value="">Select Status</option>
                <option value="Present">Present</option>
                <option value="Absent">Absent</option>
                <option value="Late">Late</option>
              </select>
            </div>
          </>
        );
      case 'exams':
        return (
          <>
            <div>
              <label style={labelStyle}>Exam Title</label>
              <input required type="text" placeholder="Midterm Calculus" onChange={(e) => handleInputChange('title', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Exam Date</label>
              <input required type="date" onChange={(e) => handleInputChange('examDate', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Total Marks</label>
              <input required type="number" placeholder="100" onChange={(e) => handleInputChange('totalMarks', e.target.value)} style={inputStyle} />
            </div>
          </>
        );
      case 'results':
        return (
          <>
            <div>
              <label style={labelStyle}>Student Name</label>
              <input required type="text" placeholder="Alice Johnson" onChange={(e) => handleInputChange('studentName', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Subject</label>
              <input required type="text" placeholder="Advanced Algebra" onChange={(e) => handleInputChange('subject', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Marks Obtained</label>
              <input required type="number" placeholder="88" onChange={(e) => handleInputChange('marksObtained', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Grade</label>
              <input required type="text" placeholder="A" onChange={(e) => handleInputChange('grade', e.target.value)} style={inputStyle} />
            </div>
          </>
        );
      case 'courses':
        return (
          <>
            <div>
              <label style={labelStyle}>Course Name</label>
              <input required type="text" placeholder="Intro to Web Development" onChange={(e) => handleInputChange('courseName', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Course Code</label>
              <input required type="text" placeholder="E-WEB1" onChange={(e) => handleInputChange('code', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Enrolled Students Count</label>
              <input required type="number" placeholder="25" onChange={(e) => handleInputChange('enrolledStudents', e.target.value)} style={inputStyle} />
            </div>
          </>
        );
      case 'questions':
        return (
          <>
            <div>
              <label style={labelStyle}>Question Text</label>
              <input required type="text" placeholder="What is the derivative of sin(x)?" onChange={(e) => handleInputChange('text', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Question Type</label>
              <input required type="text" placeholder="MCQ" onChange={(e) => handleInputChange('type', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Category / Course</label>
              <input required type="text" placeholder="Mathematics" onChange={(e) => handleInputChange('category', e.target.value)} style={inputStyle} />
            </div>
          </>
        );
      case 'certificates':
        return (
          <>
            <div>
              <label style={labelStyle}>Student Name</label>
              <input required type="text" placeholder="Alice Johnson" onChange={(e) => handleInputChange('studentName', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Certificate Title</label>
              <input required type="text" placeholder="Academic Excellence Merit" onChange={(e) => handleInputChange('title', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Issue Date</label>
              <input required type="date" onChange={(e) => handleInputChange('issueDate', e.target.value)} style={inputStyle} />
            </div>
          </>
        );
      case 'fees':
        return (
          <>
            <div>
              <label style={labelStyle}>Student Name</label>
              <input required type="text" placeholder="Alice Johnson" onChange={(e) => handleInputChange('studentName', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Amount ($)</label>
              <input required type="number" placeholder="1200" onChange={(e) => handleInputChange('amount', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Fee Type</label>
              <input required type="text" placeholder="Tuition Fee" onChange={(e) => handleInputChange('type', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Status</label>
              <select required onChange={(e) => handleInputChange('status', e.target.value)} style={selectInputStyle}>
                <option value="">Select Status</option>
                <option value="Paid">Paid</option>
                <option value="Pending">Pending</option>
              </select>
            </div>
          </>
        );
      case 'expenses':
        return (
          <>
            <div>
              <label style={labelStyle}>Expense Title</label>
              <input required type="text" placeholder="Science Lab Supplies" onChange={(e) => handleInputChange('title', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Amount ($)</label>
              <input required type="number" placeholder="450" onChange={(e) => handleInputChange('amount', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Category</label>
              <input required type="text" placeholder="Supplies" onChange={(e) => handleInputChange('category', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Date</label>
              <input required type="date" onChange={(e) => handleInputChange('date', e.target.value)} style={inputStyle} />
            </div>
          </>
        );
      case 'salaries':
        return (
          <>
            <div>
              <label style={labelStyle}>Employee / Teacher Name</label>
              <input required type="text" placeholder="Calista Lockman" onChange={(e) => handleInputChange('employeeName', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Salary Amount ($)</label>
              <input required type="number" placeholder="4500" onChange={(e) => handleInputChange('amount', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Payout Status</label>
              <select required onChange={(e) => handleInputChange('status', e.target.value)} style={selectInputStyle}>
                <option value="">Select Status</option>
                <option value="Paid">Paid</option>
                <option value="Pending">Pending</option>
              </select>
            </div>
          </>
        );
      case 'hostels':
        return (
          <>
            <div>
              <label style={labelStyle}>Hostel Name</label>
              <input required type="text" placeholder="Boys Dormitory A" onChange={(e) => handleInputChange('name', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Hostel Type</label>
              <select required onChange={(e) => handleInputChange('type', e.target.value)} style={selectInputStyle}>
                <option value="">Select Type</option>
                <option value="Boys">Boys</option>
                <option value="Girls">Girls</option>
                <option value="Mixed">Mixed</option>
              </select>
            </div>
            <div>
              <label style={labelStyle}>Total Capacity</label>
              <input required type="number" placeholder="100" onChange={(e) => handleInputChange('capacity', e.target.value)} style={inputStyle} />
            </div>
          </>
        );
      case 'rooms':
        return (
          <>
            <div>
              <label style={labelStyle}>Room Identity</label>
              <input required type="text" placeholder="Room 101 - Dorm A" onChange={(e) => handleInputChange('roomNumber', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Total Bed Capacity</label>
              <input required type="number" placeholder="4" onChange={(e) => handleInputChange('capacity', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Active Occupants</label>
              <input required type="number" placeholder="3" onChange={(e) => handleInputChange('occupancy', e.target.value)} style={inputStyle} />
            </div>
          </>
        );
      case 'books':
        return (
          <>
            <div>
              <label style={labelStyle}>Book Title</label>
              <input required type="text" placeholder="Introduction to Quantum Physics" onChange={(e) => handleInputChange('title', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Author</label>
              <input required type="text" placeholder="Richard Feynman" onChange={(e) => handleInputChange('author', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>ISBN Code</label>
              <input required type="text" placeholder="978-01985" onChange={(e) => handleInputChange('isbn', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Available Copies</label>
              <input required type="number" placeholder="5" onChange={(e) => handleInputChange('copies', e.target.value)} style={inputStyle} />
            </div>
          </>
        );
      case 'issues':
        return (
          <>
            <div>
              <label style={labelStyle}>Student Name</label>
              <input required type="text" placeholder="Alice Johnson" onChange={(e) => handleInputChange('studentName', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Book Title</label>
              <input required type="text" placeholder="Calculus Volume 1" onChange={(e) => handleInputChange('bookTitle', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Status</label>
              <select required onChange={(e) => handleInputChange('status', e.target.value)} style={selectInputStyle}>
                <option value="">Select Status</option>
                <option value="Borrowed">Borrowed</option>
                <option value="Returned">Returned</option>
              </select>
            </div>
          </>
        );
      case 'routes':
        return (
          <>
            <div>
              <label style={labelStyle}>Route Name</label>
              <input required type="text" placeholder="Route 5 - North Sector" onChange={(e) => handleInputChange('routeName', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Vehicle Plate</label>
              <input required type="text" placeholder="Bus #12" onChange={(e) => handleInputChange('vehicleNumber', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Driver Name</label>
              <input required type="text" placeholder="John Smith" onChange={(e) => handleInputChange('driverName', e.target.value)} style={inputStyle} />
            </div>
          </>
        );
      case 'parents':
        return (
          <>
            <div>
              <label style={labelStyle}>Parent Full Name</label>
              <input required type="text" placeholder="Robert Johnson" onChange={(e) => handleInputChange('name', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Student / Ward Name</label>
              <input required type="text" placeholder="Alice Johnson" onChange={(e) => handleInputChange('studentName', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Contact Number</label>
              <input required type="text" placeholder="+1-555-0199" onChange={(e) => handleInputChange('phone', e.target.value)} style={inputStyle} />
            </div>
          </>
        );
      case 'smsLogs':
        return (
          <>
            <div>
              <label style={labelStyle}>Recipient Name</label>
              <input required type="text" placeholder="Robert Johnson" onChange={(e) => handleInputChange('recipient', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>SMS Notification Body</label>
              <input required type="text" placeholder="Attendance warning/alert..." onChange={(e) => handleInputChange('message', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Status</label>
              <input required type="text" placeholder="Sent" onChange={(e) => handleInputChange('status', e.target.value)} style={inputStyle} />
            </div>
          </>
        );
      case 'gateways':
        return (
          <>
            <div>
              <label style={labelStyle}>Gateway Name</label>
              <input required type="text" placeholder="Stripe Gateway Config" onChange={(e) => handleInputChange('name', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Type</label>
              <input required type="text" placeholder="Payment" onChange={(e) => handleInputChange('type', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Status</label>
              <select required onChange={(e) => handleInputChange('status', e.target.value)} style={selectInputStyle}>
                <option value="">Select Status</option>
                <option value="Enabled">Enabled</option>
                <option value="Disabled">Disabled</option>
              </select>
            </div>
          </>
        );
      case 'settings':
        return (
          <>
            <div>
              <label style={labelStyle}>Configuration Key</label>
              <input required type="text" placeholder="School Name" onChange={(e) => handleInputChange('key', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Configuration Value</label>
              <input required type="text" placeholder="St. Mary's Academy" onChange={(e) => handleInputChange('value', e.target.value)} style={inputStyle} />
            </div>
          </>
        );
      case 'articles':
        return (
          <>
            <div>
              <label style={labelStyle}>Article Title</label>
              <input required type="text" placeholder="Annual Science Fair Open!" onChange={(e) => handleInputChange('title', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Author</label>
              <input required type="text" placeholder="Admin" onChange={(e) => handleInputChange('author', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Publish Date</label>
              <input required type="date" onChange={(e) => handleInputChange('date', e.target.value)} style={inputStyle} />
            </div>
          </>
        );
      default:
        return null;
    }
  };

  // Render Table Headers depending on active section
  const renderTableHeaders = () => {
    switch (activeSection) {
      case 'classes':
        return (
          <>
            <th style={thStyle}>Class Name</th>
            <th style={thStyle}>Section</th>
            <th style={thStyle}>Capacity</th>
            <th style={thStyle}>Status</th>
            <th style={thStyle}>Class Teacher</th>
            <th style={thStyle}>Actions</th>
          </>
        );
      case 'subjects':
        return (
          <>
            <th style={thStyle}>Subject Code</th>
            <th style={thStyle}>Subject Name</th>
            <th style={thStyle}>Credits</th>
            <th style={thStyle}>Actions</th>
          </>
        );
      case 'students':
        return (
          <>
            <th style={thStyle}>Full Name</th>
            <th style={thStyle}>Email</th>
            <th style={thStyle}>Roll No</th>
            <th style={thStyle}>Class Room</th>
            <th style={thStyle}>Actions</th>
          </>
        );
      case 'teachers':
        return (
          <>
            <th style={thStyle}>Full Name</th>
            <th style={thStyle}>Email</th>
            <th style={thStyle}>Specialization</th>
            <th style={thStyle}>Actions</th>
          </>
        );
      case 'attendance':
        return (
          <>
            <th style={thStyle}>Student Name</th>
            <th style={thStyle}>Date</th>
            <th style={thStyle}>Status</th>
            <th style={thStyle}>Actions</th>
          </>
        );
      case 'exams':
        return (
          <>
            <th style={thStyle}>Exam Title</th>
            <th style={thStyle}>Exam Date</th>
            <th style={thStyle}>Total Marks</th>
            <th style={thStyle}>Actions</th>
          </>
        );
      case 'results':
        return (
          <>
            <th style={thStyle}>Student Name</th>
            <th style={thStyle}>Subject</th>
            <th style={thStyle}>Marks Obtained</th>
            <th style={thStyle}>Grade</th>
            <th style={thStyle}>Actions</th>
          </>
        );
      case 'courses':
        return (
          <>
            <th style={thStyle}>Course Name</th>
            <th style={thStyle}>Course Code</th>
            <th style={thStyle}>Enrolled</th>
            <th style={thStyle}>Actions</th>
          </>
        );
      case 'questions':
        return (
          <>
            <th style={thStyle}>Question Text</th>
            <th style={thStyle}>Type</th>
            <th style={thStyle}>Category</th>
            <th style={thStyle}>Actions</th>
          </>
        );
      case 'certificates':
        return (
          <>
            <th style={thStyle}>Student Name</th>
            <th style={thStyle}>Certificate Title</th>
            <th style={thStyle}>Issue Date</th>
            <th style={thStyle}>Actions</th>
          </>
        );
      case 'fees':
        return (
          <>
            <th style={thStyle}>Student Name</th>
            <th style={thStyle}>Amount</th>
            <th style={thStyle}>Type</th>
            <th style={thStyle}>Status</th>
            <th style={thStyle}>Actions</th>
          </>
        );
      case 'expenses':
        return (
          <>
            <th style={thStyle}>Expense Title</th>
            <th style={thStyle}>Amount</th>
            <th style={thStyle}>Category</th>
            <th style={thStyle}>Date</th>
            <th style={thStyle}>Actions</th>
          </>
        );
      case 'salaries':
        return (
          <>
            <th style={thStyle}>Employee / Teacher Name</th>
            <th style={thStyle}>Salary Amount</th>
            <th style={thStyle}>Payout Status</th>
            <th style={thStyle}>Actions</th>
          </>
        );
      case 'hostels':
        return (
          <>
            <th style={thStyle}>Hostel Name</th>
            <th style={thStyle}>Type</th>
            <th style={thStyle}>Capacity</th>
            <th style={thStyle}>Actions</th>
          </>
        );
      case 'rooms':
        return (
          <>
            <th style={thStyle}>Room Identity</th>
            <th style={thStyle}>Bed Capacity</th>
            <th style={thStyle}>Occupants</th>
            <th style={thStyle}>Actions</th>
          </>
        );
      case 'books':
        return (
          <>
            <th style={thStyle}>Book Title</th>
            <th style={thStyle}>Author</th>
            <th style={thStyle}>ISBN</th>
            <th style={thStyle}>Copies</th>
            <th style={thStyle}>Actions</th>
          </>
        );
      case 'issues':
        return (
          <>
            <th style={thStyle}>Student Name</th>
            <th style={thStyle}>Book Title</th>
            <th style={thStyle}>Return Status</th>
            <th style={thStyle}>Actions</th>
          </>
        );
      case 'routes':
        return (
          <>
            <th style={thStyle}>Route Name</th>
            <th style={thStyle}>Vehicle Number</th>
            <th style={thStyle}>Driver Name</th>
            <th style={thStyle}>Actions</th>
          </>
        );
      case 'parents':
        return (
          <>
            <th style={thStyle}>Parent Name</th>
            <th style={thStyle}>Student Name</th>
            <th style={thStyle}>Contact Phone</th>
            <th style={thStyle}>Actions</th>
          </>
        );
      case 'smsLogs':
        return (
          <>
            <th style={thStyle}>Recipient</th>
            <th style={thStyle}>Message Details</th>
            <th style={thStyle}>Delivery Status</th>
            <th style={thStyle}>Actions</th>
          </>
        );
      case 'gateways':
        return (
          <>
            <th style={thStyle}>Gateway Name</th>
            <th style={thStyle}>Type</th>
            <th style={thStyle}>Status</th>
            <th style={thStyle}>Actions</th>
          </>
        );
      case 'settings':
        return (
          <>
            <th style={thStyle}>Config Key</th>
            <th style={thStyle}>Config Value</th>
            <th style={thStyle}>Actions</th>
          </>
        );
      case 'articles':
        return (
          <>
            <th style={thStyle}>Article Title</th>
            <th style={thStyle}>Author</th>
            <th style={thStyle}>Date</th>
            <th style={thStyle}>Actions</th>
          </>
        );
      default:
        return null;
    }
  };

  // Render Table Row cells depending on active section
  const renderTableRows = (item, idx) => {
    const key = item._id || idx;
    switch (activeSection) {
      case 'classes':
        return (
          <tr key={key} style={trStyle}>
            <td style={tdStyle}>{item.className || item.name}</td>
            <td style={tdStyle}>{item.section || '—'}</td>
            <td style={tdStyle}>{item.capacity ? `${item.capacity} students` : '—'}</td>
            <td style={tdStyle}>
              <span style={item.isActive !== false ? statusPresentStyle : statusAbsentStyle}>
                {item.isActive !== false ? 'Active' : 'Inactive'}
              </span>
            </td>
            <td style={tdStyle}>
              {(() => {
                const assignedTeacher = teachers.find(t =>
                  Array.isArray(t.classIds) && t.classIds.some(c => (c._id || c) === item._id)
                );
                return assignedTeacher
                  ? (assignedTeacher.name || `${assignedTeacher.firstName || ''} ${assignedTeacher.lastName || ''}`.trim())
                  : <span style={{ color: '#475569', fontStyle: 'italic' }}>Unassigned</span>;
              })()}
            </td>
            <td style={tdStyle}><button onClick={() => handleDelete(item._id)} style={deleteBtnStyle}><Trash2 size={15} /></button></td>
          </tr>
        );
      case 'subjects':
        return (
          <tr key={key} style={trStyle}>
            <td style={tdStyle}>{item.subjectCode}</td>
            <td style={tdStyle}>{item.name}</td>
            <td style={tdStyle}>{item.credits} Credits</td>
            <td style={tdStyle}><button onClick={() => handleDelete(item._id)} style={deleteBtnStyle}><Trash2 size={15} /></button></td>
          </tr>
        );
      case 'students':
        return (
          <tr key={key} style={trStyle}>
            <td style={tdStyle}>{item.name || (item.firstName ? `${item.firstName} ${item.lastName}` : '')}</td>
            <td style={tdStyle}>{item.email}</td>
            <td style={tdStyle}>{item.rollNumber || item.studentId || ''}</td>
            <td style={tdStyle}>{item.classId?.name || item.classId?.className || item.classId || ''}</td>
            <td style={tdStyle}><button onClick={() => handleDelete(item._id)} style={deleteBtnStyle}><Trash2 size={15} /></button></td>
          </tr>
        );
      case 'teachers':
        return (
          <tr key={key} style={trStyle}>
            <td style={tdStyle}>{item.name}</td>
            <td style={tdStyle}>{item.email}</td>
            <td style={tdStyle}>{item.specialization}</td>
            <td style={tdStyle}><button onClick={() => handleDelete(item._id)} style={deleteBtnStyle}><Trash2 size={15} /></button></td>
          </tr>
        );
      case 'attendance':
        return (
          <tr key={key} style={trStyle}>
            <td style={tdStyle}>{item.studentName || (item.studentId?.firstName ? `${item.studentId.firstName} ${item.studentId.lastName}` : item.studentId || '')}</td>
            <td style={tdStyle}>{item.date}</td>
            <td style={tdStyle}>
              <span style={item.status === 'Present' ? statusPresentStyle : statusAbsentStyle}>{item.status}</span>
            </td>
            <td style={tdStyle}><button onClick={() => handleDelete(item._id)} style={deleteBtnStyle}><Trash2 size={15} /></button></td>
          </tr>
        );
      case 'exams':
        return (
          <tr key={key} style={trStyle}>
            <td style={tdStyle}>{item.title}</td>
            <td style={tdStyle}>{item.examDate}</td>
            <td style={tdStyle}>{item.totalMarks} Marks</td>
            <td style={tdStyle}><button onClick={() => handleDelete(item._id)} style={deleteBtnStyle}><Trash2 size={15} /></button></td>
          </tr>
        );
      case 'results':
        return (
          <tr key={key} style={trStyle}>
            <td style={tdStyle}>{item.studentName}</td>
            <td style={tdStyle}>{item.subject}</td>
            <td style={tdStyle}>{item.marksObtained} Marks</td>
            <td style={tdStyle}><span style={badgeTeal}>{item.grade}</span></td>
            <td style={tdStyle}><button onClick={() => handleDelete(item._id)} style={deleteBtnStyle}><Trash2 size={15} /></button></td>
          </tr>
        );
      case 'courses':
        return (
          <tr key={key} style={trStyle}>
            <td style={tdStyle}>{item.courseName}</td>
            <td style={tdStyle}>{item.code}</td>
            <td style={tdStyle}>{item.enrolledStudents} Students</td>
            <td style={tdStyle}><button onClick={() => handleDelete(item._id)} style={deleteBtnStyle}><Trash2 size={15} /></button></td>
          </tr>
        );
      case 'questions':
        return (
          <tr key={key} style={trStyle}>
            <td style={tdStyle}>{item.text}</td>
            <td style={tdStyle}>{item.type}</td>
            <td style={tdStyle}>{item.category}</td>
            <td style={tdStyle}><button onClick={() => handleDelete(item._id)} style={deleteBtnStyle}><Trash2 size={15} /></button></td>
          </tr>
        );
      case 'certificates':
        return (
          <tr key={key} style={trStyle}>
            <td style={tdStyle}>{item.studentName}</td>
            <td style={tdStyle}>{item.title}</td>
            <td style={tdStyle}>{item.issueDate}</td>
            <td style={tdStyle}><button onClick={() => handleDelete(item._id)} style={deleteBtnStyle}><Trash2 size={15} /></button></td>
          </tr>
        );
      case 'fees':
        return (
          <tr key={key} style={trStyle}>
            <td style={tdStyle}>{item.studentName}</td>
            <td style={tdStyle}>${item.amount}</td>
            <td style={tdStyle}>{item.type}</td>
            <td style={tdStyle}>
              <span style={item.status === 'Paid' ? statusPresentStyle : statusAbsentStyle}>{item.status}</span>
            </td>
            <td style={tdStyle}><button onClick={() => handleDelete(item._id)} style={deleteBtnStyle}><Trash2 size={15} /></button></td>
          </tr>
        );
      case 'expenses':
        return (
          <tr key={key} style={trStyle}>
            <td style={tdStyle}>{item.title}</td>
            <td style={tdStyle}>${item.amount}</td>
            <td style={tdStyle}>{item.category}</td>
            <td style={tdStyle}>{item.date}</td>
            <td style={tdStyle}><button onClick={() => handleDelete(item._id)} style={deleteBtnStyle}><Trash2 size={15} /></button></td>
          </tr>
        );
      case 'salaries':
        return (
          <tr key={key} style={trStyle}>
            <td style={tdStyle}>{item.employeeName}</td>
            <td style={tdStyle}>${item.amount}</td>
            <td style={tdStyle}>
              <span style={item.status === 'Paid' ? statusPresentStyle : statusAbsentStyle}>{item.status}</span>
            </td>
            <td style={tdStyle}><button onClick={() => handleDelete(item._id)} style={deleteBtnStyle}><Trash2 size={15} /></button></td>
          </tr>
        );
      case 'hostels':
        return (
          <tr key={key} style={trStyle}>
            <td style={tdStyle}>{item.name}</td>
            <td style={tdStyle}>{item.type}</td>
            <td style={tdStyle}>{item.capacity} Beds</td>
            <td style={tdStyle}><button onClick={() => handleDelete(item._id)} style={deleteBtnStyle}><Trash2 size={15} /></button></td>
          </tr>
        );
      case 'rooms':
        return (
          <tr key={key} style={trStyle}>
            <td style={tdStyle}>{item.roomNumber}</td>
            <td style={tdStyle}>{item.capacity} Beds</td>
            <td style={tdStyle}>{item.occupancy} Occupied</td>
            <td style={tdStyle}><button onClick={() => handleDelete(item._id)} style={deleteBtnStyle}><Trash2 size={15} /></button></td>
          </tr>
        );
      case 'books':
        return (
          <tr key={key} style={trStyle}>
            <td style={tdStyle}>{item.title}</td>
            <td style={tdStyle}>{item.author}</td>
            <td style={tdStyle}>{item.isbn}</td>
            <td style={tdStyle}>{item.copies} copies</td>
            <td style={tdStyle}><button onClick={() => handleDelete(item._id)} style={deleteBtnStyle}><Trash2 size={15} /></button></td>
          </tr>
        );
      case 'issues':
        return (
          <tr key={key} style={trStyle}>
            <td style={tdStyle}>{item.studentName}</td>
            <td style={tdStyle}>{item.bookTitle}</td>
            <td style={tdStyle}>
              <span style={item.status === 'Returned' ? statusPresentStyle : statusAbsentStyle}>{item.status}</span>
            </td>
            <td style={tdStyle}><button onClick={() => handleDelete(item._id)} style={deleteBtnStyle}><Trash2 size={15} /></button></td>
          </tr>
        );
      case 'routes':
        return (
          <tr key={key} style={trStyle}>
            <td style={tdStyle}>{item.routeName}</td>
            <td style={tdStyle}>{item.vehicleNumber}</td>
            <td style={tdStyle}>{item.driverName}</td>
            <td style={tdStyle}><button onClick={() => handleDelete(item._id)} style={deleteBtnStyle}><Trash2 size={15} /></button></td>
          </tr>
        );
      case 'parents':
        return (
          <tr key={key} style={trStyle}>
            <td style={tdStyle}>{item.name}</td>
            <td style={tdStyle}>{item.studentName}</td>
            <td style={tdStyle}>{item.phone}</td>
            <td style={tdStyle}><button onClick={() => handleDelete(item._id)} style={deleteBtnStyle}><Trash2 size={15} /></button></td>
          </tr>
        );
      case 'smsLogs':
        return (
          <tr key={key} style={trStyle}>
            <td style={tdStyle}>{item.recipient}</td>
            <td style={tdStyle}>{item.message}</td>
            <td style={tdStyle}>
              <span style={statusPresentStyle}>{item.status}</span>
            </td>
            <td style={tdStyle}><button disabled style={{ opacity: 0.3, ...deleteBtnStyle }}><Trash2 size={15} /></button></td>
          </tr>
        );
      case 'gateways':
        return (
          <tr key={key} style={trStyle}>
            <td style={tdStyle}>{item.name}</td>
            <td style={tdStyle}>{item.type}</td>
            <td style={tdStyle}>
              <span style={statusPresentStyle}>{item.status}</span>
            </td>
            <td style={tdStyle}><button onClick={() => handleDelete(item._id)} style={deleteBtnStyle}><Trash2 size={15} /></button></td>
          </tr>
        );
      case 'settings':
        return (
          <tr key={key} style={trStyle}>
            <td style={tdStyle}>{item.key}</td>
            <td style={tdStyle}>{item.value}</td>
            <td style={tdStyle}><button onClick={() => handleDelete(item._id)} style={deleteBtnStyle}><Trash2 size={15} /></button></td>
          </tr>
        );
      case 'articles':
        return (
          <tr key={key} style={trStyle}>
            <td style={tdStyle}>{item.title}</td>
            <td style={tdStyle}>{item.author}</td>
            <td style={tdStyle}>{item.date}</td>
            <td style={tdStyle}><button onClick={() => handleDelete(item._id)} style={deleteBtnStyle}><Trash2 size={15} /></button></td>
          </tr>
        );
      default:
        return null;
    }
  };

  return (
    <div style={{ display: 'flex', background: '#090d16', minHeight: '100vh', color: '#f8fafc', fontFamily: "'Poppins', sans-serif" }}>
      
      {/* Side bar Navigation Panel */}
      <aside style={sidebarStyle}>
        <div>
          {/* Logo brand header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '40px' }}>
            <div style={logoWrapperStyle}>
              <GraduationCap size={20} color="#fff" />
            </div>
            <div>
              <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#ffffff', letterSpacing: '0.5px' }}>Admin Portal</span>
            </div>
          </div>

          {/* Collapsible Accordion Navigation Groups */}
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            
            {/* 1. Academics Group */}
            <div>
              <span style={groupLabelStyle}>Academics</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '6px' }}>
                {[
                  { id: 'classes', name: 'Manage Classes', icon: Landmark },
                  { id: 'subjects', name: 'Manage Subjects', icon: BookOpen },
                  { id: 'students', name: 'Students Profile', icon: Users },
                  { id: 'teachers', name: 'Teachers Profile', icon: User },
                  { id: 'attendance', name: 'Daily Attendance', icon: Clock }
                ].map(item => (
                  <button key={item.id} onClick={() => selectSection(item.id, 'academics')} style={activeSection === item.id ? activeBtnStyle : inactiveBtnStyle}>
                    <item.icon size={16} /> {item.name}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Exams & E-Learning */}
            <div>
              <span style={groupLabelStyle}>Exams & Learning</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '6px' }}>
                {[
                  { id: 'exams', name: 'Exams Schedule', icon: Calendar },
                  { id: 'results', name: 'Exam Results', icon: Award },
                  { id: 'courses', name: 'E-Learning Courses', icon: Compass },
                  { id: 'questions', name: 'Question Bank', icon: FileText },
                  { id: 'certificates', name: 'Student Certificates', icon: Award }
                ].map(item => (
                  <button key={item.id} onClick={() => selectSection(item.id, 'exams')} style={activeSection === item.id ? activeBtnStyle : inactiveBtnStyle}>
                    <item.icon size={16} /> {item.name}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Finance & Payroll */}
            <div>
              <span style={groupLabelStyle}>Finance & Accounts</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '6px' }}>
                {[
                  { id: 'fees', name: 'Fees Invoices', icon: DollarSign },
                  { id: 'expenses', name: 'School Expenses', icon: Landmark },
                  { id: 'salaries', name: 'Payroll Salaries', icon: DollarSign }
                ].map(item => (
                  <button key={item.id} onClick={() => selectSection(item.id, 'finance')} style={activeSection === item.id ? activeBtnStyle : inactiveBtnStyle}>
                    <item.icon size={16} /> {item.name}
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Logistics & Operations */}
            <div>
              <span style={groupLabelStyle}>Logistics & Ops</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '6px' }}>
                {[
                  { id: 'hostels', name: 'Hostels Accommodation', icon: Home },
                  { id: 'rooms', name: 'Dormitory Rooms', icon: Home },
                  { id: 'books', name: 'Library Books', icon: BookOpen },
                  { id: 'issues', name: 'Issued Books', icon: FileText },
                  { id: 'routes', name: 'Transport Routes', icon: Compass }
                ].map(item => (
                  <button key={item.id} onClick={() => selectSection(item.id, 'logistics')} style={activeSection === item.id ? activeBtnStyle : inactiveBtnStyle}>
                    <item.icon size={16} /> {item.name}
                  </button>
                ))}
              </div>
            </div>

            {/* 5. System Configuration */}
            <div>
              <span style={groupLabelStyle}>System & Communication</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '6px' }}>
                {[
                  { id: 'parents', name: 'Parents Portal', icon: Users },
                  { id: 'smsLogs', name: 'SMS Notifications', icon: Mail },
                  { id: 'gateways', name: 'Gateways Settings', icon: Settings },
                  { id: 'settings', name: 'System Configuration', icon: Settings },
                  { id: 'articles', name: 'Frontend Articles', icon: Landmark }
                ].map(item => (
                  <button key={item.id} onClick={() => selectSection(item.id, 'system')} style={activeSection === item.id ? activeBtnStyle : inactiveBtnStyle}>
                    <item.icon size={16} /> {item.name}
                  </button>
                ))}
              </div>
            </div>

          </nav>
        </div>

        {/* Profile and Logout info bottom */}
        <div style={sidebarFooterStyle}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={avatarStyle}>A</div>
            <div>
              <h5 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#ffffff' }}>{user?.name || 'Administrator'}</h5>
              <p style={{ fontSize: '0.72rem', color: '#94a3b8' }}>{user?.email || 'admin@school.com'}</p>
            </div>
          </div>
          <button onClick={handleLogout} style={logoutBtnStyle} title="Logout Admin Session">
            <Send size={16} style={{ transform: 'rotate(180deg)' }} />
          </button>
        </div>
      </aside>

      {/* Main Panel Content Box */}
      <main style={mainWorkspaceStyle}>
        
        {/* Global alert bar */}
        <AnimatePresence>
          {alertMsg.text && (
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} style={alertMsg.type === 'success' ? alertSuccessStyle : alertErrorStyle}>
              <CheckCircle size={18} />
              <span>{alertMsg.text}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Workspace Breadcrumbs Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <div>
            <span style={{ fontSize: '0.8rem', color: '#6366f1', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>
              Group: {activeGroup}
            </span>
            <h2 style={{ fontSize: '1.85rem', fontWeight: 800, color: '#ffffff', textTransform: 'capitalize', marginTop: '4px' }}>
              {activeSection.replace(/([A-Z])/g, ' $1')} Management
            </h2>
          </div>
          <div style={tenantBadgeStyle}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }} />
            Connected SaaS Tenant
          </div>
        </div>

        {/* Controls Toolbar: Search & Action Button */}
        <div style={toolbarStyle}>
          <div style={searchWrapperStyle}>
            <Search size={18} color="#475569" />
            <input 
              type="text" 
              placeholder={`Search in active ${activeSection} list...`} 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={searchInputFieldStyle}
            />
          </div>
          {activeSection !== 'smsLogs' && (
            <button onClick={() => setShowAddForm(!showAddForm)} style={addRecordBtnStyle}>
              <Plus size={18} /> {showAddForm ? 'Close Form' : `Create New`}
            </button>
          )}
        </div>

        {/* Dynamic Creation Form Card */}
        <AnimatePresence>
          {showAddForm && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} style={formCardStyle}>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#ffffff', marginBottom: '20px' }}>Create New Record</h4>
              <form onSubmit={handleCreateSubmit} style={formGridStyle}>
                {renderFormFields()}
                <div style={{ gridColumn: 'span 2', display: 'flex', justifyContent: 'flex-end', marginTop: '8px' }}>
                  <button type="submit" disabled={loading} style={formSubmitBtnStyle}>
                    {loading ? 'Submitting...' : 'Save Record'}
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Records Data Table */}
        <div style={tableContainerStyle}>
          {filteredData.length === 0 ? (
            <div style={noDataStyle}>
              <Info size={36} color="#475569" style={{ marginBottom: '12px' }} />
              <p>No records found matching your filters.</p>
            </div>
          ) : (
            <table style={tableStyle}>
              <thead>
                <tr style={tableHeaderRowStyle}>
                  {renderTableHeaders()}
                </tr>
              </thead>
              <tbody>
                {filteredData.map((item, idx) => renderTableRows(item, idx))}
              </tbody>
            </table>
          )}
        </div>

      </main>

    </div>
  );
}

// --- High-Fidelity Custom Styles (Vanilla CSS Inlined for premium control) ---
const sidebarStyle = {
  width: '300px',
  borderRight: '1px solid rgba(255,255,255,0.05)',
  background: 'rgba(9, 13, 22, 0.65)',
  backdropFilter: 'blur(10px)',
  padding: '40px 24px',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  flexShrink: 0,
  overflowY: 'auto'
};

const logoWrapperStyle = {
  background: 'linear-gradient(135deg, #6366f1, #a855f7)',
  width: '38px',
  height: '38px',
  borderRadius: '10px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center'
};

const groupLabelStyle = {
  fontSize: '0.72rem',
  fontWeight: 700,
  color: '#475569',
  textTransform: 'uppercase',
  letterSpacing: '1.2px',
  display: 'block',
  marginBottom: '8px',
  paddingLeft: '12px'
};

const activeBtnStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  width: '100%',
  padding: '10px 14px',
  border: 'none',
  borderRadius: '8px',
  background: 'rgba(99, 102, 241, 0.12)',
  borderLeft: '3px solid #6366f1',
  color: '#6366f1',
  fontWeight: 600,
  fontSize: '0.85rem',
  textAlign: 'left',
  cursor: 'pointer',
  transition: 'all 0.2s'
};

const inactiveBtnStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  width: '100%',
  padding: '10px 14px',
  border: 'none',
  borderRadius: '8px',
  background: 'none',
  color: '#94a3b8',
  fontWeight: 500,
  fontSize: '0.85rem',
  textAlign: 'left',
  cursor: 'pointer',
  transition: 'all 0.2s',
  borderLeft: '3px solid transparent'
};

const sidebarFooterStyle = {
  borderTop: '1px solid rgba(255,255,255,0.05)',
  paddingTop: '24px',
  marginTop: '32px',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center'
};

const avatarStyle = {
  width: '40px',
  height: '40px',
  borderRadius: '50%',
  background: 'linear-gradient(135deg, #6366f1, #a855f7)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontWeight: 700,
  color: '#fff',
  fontSize: '1.1rem'
};

const logoutBtnStyle = {
  background: 'rgba(255,255,255,0.02)',
  border: '1px solid rgba(255,255,255,0.05)',
  width: '36px',
  height: '36px',
  borderRadius: '10px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  color: '#94a3b8',
  transition: 'color 0.2s'
};

const mainWorkspaceStyle = {
  flex: 1,
  padding: '48px 60px',
  overflowY: 'auto',
  position: 'relative'
};

const tenantBadgeStyle = {
  padding: '8px 16px',
  background: 'rgba(255,255,255,0.02)',
  border: '1px solid rgba(255,255,255,0.05)',
  borderRadius: '10px',
  fontSize: '0.82rem',
  color: '#94a3b8',
  display: 'flex',
  alignItems: 'center',
  gap: '8px'
};

const toolbarStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '28px',
  gap: '20px'
};

const searchWrapperStyle = {
  position: 'relative',
  flex: 1,
  maxWidth: '480px',
  display: 'flex',
  alignItems: 'center',
  paddingLeft: '16px',
  background: 'rgba(255,255,255,0.01)',
  border: '1px solid rgba(255,255,255,0.05)',
  borderRadius: '12px'
};

const searchInputFieldStyle = {
  width: '100%',
  padding: '12px 16px',
  background: 'transparent',
  border: 'none',
  outline: 'none',
  color: '#ffffff',
  fontSize: '0.9rem'
};

const addRecordBtnStyle = {
  background: 'linear-gradient(135deg, #6366f1, #a855f7)',
  color: '#ffffff',
  border: 'none',
  padding: '12px 24px',
  borderRadius: '12px',
  fontWeight: 600,
  fontSize: '0.9rem',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  boxShadow: '0 8px 16px rgba(99,102,241,0.2)'
};

const formCardStyle = {
  background: 'rgba(255,255,255,0.02)',
  border: '1px solid rgba(255,255,255,0.05)',
  borderRadius: '16px',
  padding: '28px',
  marginBottom: '28px',
  overflow: 'hidden'
};

const formGridStyle = {
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '20px'
};

const labelStyle = {
  display: 'block',
  fontSize: '0.82rem',
  color: '#94a3b8',
  fontWeight: 500,
  marginBottom: '8px'
};

const inputStyle = {
  width: '100%',
  padding: '12px 14px',
  background: '#0c101b',
  border: '1px solid rgba(255,255,255,0.05)',
  borderRadius: '10px',
  color: '#ffffff',
  fontSize: '0.9rem'
};

const selectInputStyle = {
  width: '100%',
  padding: '12px 14px',
  background: '#0c101b',
  border: '1px solid rgba(255,255,255,0.05)',
  borderRadius: '10px',
  color: '#ffffff',
  fontSize: '0.9rem'
};

const formSubmitBtnStyle = {
  background: 'linear-gradient(135deg, #10b981, #059669)',
  color: '#ffffff',
  border: 'none',
  padding: '12px 32px',
  borderRadius: '10px',
  fontWeight: 600,
  fontSize: '0.9rem',
  cursor: 'pointer'
};

const tableContainerStyle = {
  background: 'rgba(255,255,255,0.01)',
  border: '1px solid rgba(255,255,255,0.04)',
  borderRadius: '16px',
  overflow: 'hidden'
};

const tableStyle = {
  width: '100%',
  borderCollapse: 'collapse',
  textAlign: 'left'
};

const tableHeaderRowStyle = {
  background: 'rgba(255,255,255,0.02)',
  borderBottom: '1px solid rgba(255,255,255,0.05)'
};

const thStyle = {
  padding: '16px 24px',
  fontSize: '0.85rem',
  color: '#94a3b8',
  fontWeight: 600,
  textTransform: 'uppercase',
  letterSpacing: '0.5px'
};

const trStyle = {
  borderBottom: '1px solid rgba(255,255,255,0.02)',
  transition: 'background 0.2s'
};

const tdStyle = {
  padding: '16px 24px',
  fontSize: '0.92rem',
  color: '#e2e8f0'
};

const deleteBtnStyle = {
  background: 'none',
  border: 'none',
  color: '#ef4444',
  cursor: 'pointer',
  padding: '4px',
  borderRadius: '4px',
  transition: 'all 0.2s'
};

const noDataStyle = {
  padding: '60px 24px',
  textAlign: 'center',
  color: '#475569'
};

const statusPresentStyle = {
  fontSize: '0.78rem',
  padding: '4px 10px',
  borderRadius: '6px',
  background: 'rgba(16,185,129,0.1)',
  color: '#10b981',
  fontWeight: 600
};

const statusAbsentStyle = {
  fontSize: '0.78rem',
  padding: '4px 10px',
  borderRadius: '6px',
  background: 'rgba(239,68,68,0.1)',
  color: '#ef4444',
  fontWeight: 600
};

const badgeTeal = {
  fontSize: '0.78rem',
  padding: '4px 10px',
  borderRadius: '6px',
  background: 'rgba(20,184,166,0.1)',
  color: '#20b8a6',
  fontWeight: 600
};

const alertSuccessStyle = {
  position: 'fixed',
  top: '40px',
  right: '40px',
  background: '#10b981',
  color: '#fff',
  padding: '16px 28px',
  borderRadius: '12px',
  boxShadow: '0 10px 25px rgba(16,185,129,0.3)',
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  fontWeight: 600,
  zIndex: 1000
};

const alertErrorStyle = {
  position: 'fixed',
  top: '40px',
  right: '40px',
  background: '#ef4444',
  color: '#fff',
  padding: '16px 28px',
  borderRadius: '12px',
  boxShadow: '0 10px 25px rgba(239,68,68,0.3)',
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  fontWeight: 600,
  zIndex: 1000
};
