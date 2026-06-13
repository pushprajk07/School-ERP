import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { studentService, adminService } from '../../services/api';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User, Calendar, BookOpen, FileText, LogOut, CheckCircle,
  Clock, Award, DollarSign, Home, Compass, MessageSquare,
  Info, UploadCloud, GraduationCap, Bell, TrendingUp, Zap,
  ChevronRight, BookMarked, FlaskConical, Star, AlertCircle,
  Megaphone, ClipboardList, BarChart3, Target,
  Phone, MapPin, Users, Lock, Eye, EyeOff, Edit3, ShieldCheck,
  Activity, BookCheck, BadgeCheck
} from 'lucide-react';

export default function StudentDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [alertText, setAlertText] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [profileTab, setProfileTab] = useState('personal');
  const [showPassword, setShowPassword] = useState(false);

  // Student Profile Fields
  const [studentPhone, setStudentPhone] = useState('+1-555-4422');
  const [studentAddress, setStudentAddress] = useState('123 College Ave, Springfield');
  const [studentDOB, setStudentDOB] = useState('2010-04-15');
  const [studentBlood, setStudentBlood] = useState('O+');
  const [studentNationality, setStudentNationality] = useState('American');
  const [studentReligion, setStudentReligion] = useState('Christian');
  const [fatherName, setFatherName] = useState('Robert Johnson');
  const [fatherPhone, setFatherPhone] = useState('+1-555-0199');
  const [fatherOccupation, setFatherOccupation] = useState('Engineer');
  const [motherName, setMotherName] = useState('Mary Johnson');
  const [motherPhone, setMotherPhone] = useState('+1-555-0200');
  const [motherOccupation, setMotherOccupation] = useState('Teacher');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Datasets
  const [routine, setRoutine] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [attendanceReport, setAttendanceReport] = useState(null);
  const [books, setBooks] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [hostelRoom] = useState({ roomNumber: 'Room 202 - Dorm B', status: 'Assigned', hostel: 'Girls Dormitory B' });

  const results = [
    { subject: 'Advanced Algebra', score: 88, grade: 'A', status: 'Passed', color: '#6366f1' },
    { subject: 'Electromagnetism', score: 72, grade: 'B', status: 'Passed', color: '#f59e0b' },
    { subject: 'Computer Science', score: 95, grade: 'A+', status: 'Passed', color: '#10b981' },
    { subject: 'English Literature', score: 68, grade: 'C', status: 'Passed', color: '#ec4899' },
  ];

  const upcomingExams = [
    { subject: 'Advanced Algebra', date: 'June 12, 2026', time: '10:00 AM', room: 'Hall A', type: 'Midterm' },
    { subject: 'Physics Lab Practical', date: 'June 15, 2026', time: '02:00 PM', room: 'Lab B', type: 'Practical' },
    { subject: 'Computer Science', date: 'June 18, 2026', time: '09:00 AM', room: 'Lab C', type: 'Theory' },
  ];

  const notifications = [
    { id: 1, text: 'Attendance warning: You were absent on 2026-05-31', type: 'warning', time: '2 hrs ago' },
    { id: 2, text: 'Assignment "Calculus Worksheet" due tomorrow!', type: 'urgent', time: '5 hrs ago' },
    { id: 3, text: 'Fee Invoice INV-1029 is now due.', type: 'info', time: '1 day ago' },
    { id: 4, text: 'Science Fair registrations are now open.', type: 'success', time: '2 days ago' },
  ];

  const announcements = [
    { title: 'Annual Science Fair Registrations Open!', date: 'June 01, 2026', summary: 'All students are encouraged to register projects before June 10.', category: 'Events', color: '#6366f1' },
    { title: 'Summer Vacation Announcement', date: 'May 28, 2026', summary: 'School will remain closed from June 20 to July 15, 2026.', category: 'Holiday', color: '#f59e0b' },
    { title: 'Parent-Teacher Meeting Scheduled', date: 'May 25, 2026', summary: 'PTM is scheduled for June 5th. Please inform your parents to attend.', category: 'Important', color: '#ec4899' },
  ];

  const courses = [
    { id: 'crs-1', courseName: 'Intro to Web Development', code: 'E-WEB1', instructor: 'Calista Lockman' },
    { id: 'crs-2', courseName: 'Practical Mechanics', code: 'E-MECH2', instructor: 'Dr. Dana Ruecker' }
  ];

  const questionBank = [
    { id: 'q-1', text: 'What is the derivative of sin(x)?', category: 'Mathematics', type: 'MCQ' },
    { id: 'q-2', text: "Define Newton's Second Law of Motion.", category: 'Physics', type: 'Short Answer' }
  ];

  const smsLogs = [
    { message: 'Attendance warning: Alice Johnson was absent on 2026-05-31', date: 'May 31, 2026' },
    { message: 'Notice: Tuition Fee Invoice INV-1029 is now due.', date: 'May 25, 2026' }
  ];

  const certificates = [
    { id: 'cert-1', title: 'Academic Excellence Merit', issueDate: 'June 02, 2026' }
  ];

  const triggerAlert = (text) => {
    setAlertText(text);
    setTimeout(() => setAlertText(''), 3000);
  };

  useEffect(() => {
    const fetchStudentData = async () => {
      try {
        const routineRes = await studentService.getRoutine().catch(() => ({ success: false }));
        if (routineRes.success) setRoutine(routineRes.data);
        else setRoutine([
          { id: 1, subject: 'Advanced Mathematics', day: 'Monday', time: '09:00 AM - 10:30 AM', room: 'Room 302', teacher: 'Calista Lockman' },
          { id: 2, subject: 'Physics Lab', day: 'Monday', time: '11:00 AM - 12:30 PM', room: 'Lab B', teacher: 'Dr. Dana Ruecker' },
          { id: 3, subject: 'Computer Science', day: 'Monday', time: '01:30 PM - 03:00 PM', room: 'Lab C', teacher: 'Mr. James Clarke' },
        ]);

        const subjectsRes = await studentService.getSubjects().catch(() => ({ success: false }));
        if (subjectsRes.success) setSubjects(subjectsRes.data);
        else setSubjects([
          { code: 'MATH-101', name: 'Advanced Algebra', credits: 4, type: 'Theory' },
          { code: 'PHYS-202', name: 'Electromagnetism', credits: 4, type: 'Theory' },
          { code: 'CS-301', name: 'Computer Science', credits: 3, type: 'Theory' },
          { code: 'ENG-102', name: 'English Literature', credits: 2, type: 'Theory' },
          { code: 'CHEM-201', name: 'Organic Chemistry', credits: 3, type: 'Lab' },
        ]);

        const assignmentsRes = await studentService.getAssignments().catch(() => ({ success: false }));
        if (assignmentsRes.success) setAssignments(assignmentsRes.data);
        else setAssignments([
          { id: 'asm-1', title: 'Calculus Double Integrals Worksheet', subject: 'Advanced Mathematics', dueDate: 'June 10, 2026', status: 'Pending' },
          { id: 'asm-2', title: 'Newtonian Fluid Motion Lab Report', subject: 'Physics Lab', dueDate: 'June 15, 2026', status: 'Submitted' },
          { id: 'asm-3', title: 'Binary Trees Implementation', subject: 'Computer Science', dueDate: 'June 08, 2026', status: 'Pending' },
        ]);

        const attRes = await studentService.getAttendanceReport().catch(() => ({ success: false }));
        setAttendanceReport(attRes.success ? attRes.data : {
          summary: { totalClasses: 48, presentCount: 44, absentCount: 4, attendancePercentage: '91.67%' },
          fine: { totalAbsentFine: 10 },
          records: [
            { date: '2026-06-02', status: 'Present' },
            { date: '2026-06-01', status: 'Present' },
            { date: '2026-05-31', status: 'Absent' },
            { date: '2026-05-30', status: 'Present' },
          ]
        });

        const booksRes = await adminService.getBooks().catch(() => ({ success: false }));
        setBooks(booksRes.success ? booksRes.data : []);

        const routesRes = await adminService.getRoutes().catch(() => ({ success: false }));
        setRoutes(routesRes.success ? routesRes.data : []);
      } catch (err) {
        console.warn('API data fetch failed, loading fallback datasets');
      }
    };
    fetchStudentData();
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleProfileUpdate = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 2500);
    }, 1000);
  };

  const pendingAssignments = assignments.filter(a => a.status !== 'Submitted').length;
  const attPct = attendanceReport?.summary?.attendancePercentage || '91.67%';

  const renderTabContent = () => {
    switch (activeTab) {

      // ============================================================
      // DASHBOARD (main overview)
      // ============================================================
      case 'dashboard':
      default:
        return (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}>

            {/* ── WELCOME HEADER ─────────────────────────────────── */}
            <div style={{
              background: 'linear-gradient(135deg, rgba(99,102,241,0.12) 0%, rgba(168,85,247,0.08) 50%, rgba(245,158,11,0.06) 100%)',
              border: '1px solid rgba(99,102,241,0.15)',
              borderRadius: '24px',
              padding: '32px 36px',
              position: 'relative',
              overflow: 'hidden'
            }}>
              {/* Background shimmer orb */}
              <div style={{
                position: 'absolute', top: '-40px', right: '-40px',
                width: '200px', height: '200px',
                background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)',
                borderRadius: '50%', pointerEvents: 'none'
              }} />

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '24px' }}>

                {/* Student Info */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                  <div style={{
                    width: '70px', height: '70px', borderRadius: '50%',
                    background: 'linear-gradient(135deg, #6366f1, #a855f7)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.8rem', fontWeight: 800, color: '#fff',
                    boxShadow: '0 8px 24px rgba(99,102,241,0.35)',
                    flexShrink: 0
                  }}>
                    {(user?.name || 'Alice').charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p style={{ fontSize: '0.8rem', color: '#a855f7', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1.2px', margin: 0 }}>
                      Welcome back 👋
                    </p>
                    <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#ffffff', margin: '4px 0 8px 0' }}>
                      {user?.name || 'Alice Johnson'}
                    </h2>
                    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                      {[
                        { label: 'Grade 10-A', icon: '🎓' },
                        { label: 'Roll #101', icon: '🪪' },
                        { label: 'Academic Year 2026', icon: '📅' },
                      ].map((tag, i) => (
                        <span key={i} style={{
                          display: 'flex', alignItems: 'center', gap: '5px',
                          background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)',
                          borderRadius: '20px', padding: '4px 12px',
                          fontSize: '0.78rem', color: '#cbd5e1', fontWeight: 600
                        }}>
                          {tag.icon} {tag.label}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Notifications + Quick Actions */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'flex-end' }}>

                  {/* Notification Bell */}
                  <div style={{ position: 'relative' }}>
                    <button
                      onClick={() => setShowNotifications(!showNotifications)}
                      style={{
                        position: 'relative',
                        background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '12px', padding: '10px 16px',
                        display: 'flex', alignItems: 'center', gap: '8px',
                        color: '#e2e8f0', fontSize: '0.88rem', fontWeight: 600, cursor: 'pointer'
                      }}>
                      <Bell size={16} />
                      Notifications
                      <span style={{
                        background: '#ef4444', color: '#fff', borderRadius: '50%',
                        width: '18px', height: '18px', fontSize: '0.7rem',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700
                      }}>
                        {notifications.length}
                      </span>
                    </button>

                    {/* Dropdown */}
                    <AnimatePresence>
                      {showNotifications && (
                        <motion.div
                          initial={{ opacity: 0, y: -8, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -8, scale: 0.95 }}
                          style={{
                            position: 'absolute', right: 0, top: '48px', width: '340px',
                            background: '#0f1629', border: '1px solid rgba(99,102,241,0.2)',
                            borderRadius: '16px', padding: '16px', zIndex: 100,
                            boxShadow: '0 20px 40px rgba(0,0,0,0.5)'
                          }}>
                          <p style={{ fontSize: '0.8rem', color: '#6366f1', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '12px' }}>
                            Recent Alerts
                          </p>
                          {notifications.map((n) => {
                            const colors = { warning: '#f59e0b', urgent: '#ef4444', info: '#6366f1', success: '#10b981' };
                            return (
                              <div key={n.id} style={{
                                padding: '12px', borderRadius: '10px',
                                background: `rgba(${n.type === 'urgent' ? '239,68,68' : n.type === 'warning' ? '245,158,11' : n.type === 'success' ? '16,185,129' : '99,102,241'},0.08)`,
                                borderLeft: `3px solid ${colors[n.type]}`,
                                marginBottom: '8px'
                              }}>
                                <p style={{ fontSize: '0.85rem', color: '#e2e8f0', margin: 0 }}>{n.text}</p>
                                <span style={{ fontSize: '0.72rem', color: '#64748b', marginTop: '4px', display: 'block' }}>{n.time}</span>
                              </div>
                            );
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Quick Actions Row */}
                  <div style={{ display: 'flex', gap: '10px' }}>
                    {[
                      { label: 'View Results', emoji: '📊', action: () => setActiveTab('exams') },
                      { label: 'My Fees', emoji: '💳', action: () => setActiveTab('finance') },
                      { label: 'Timetable', emoji: '📅', action: () => setActiveTab('academic') },
                    ].map((q, i) => (
                      <button key={i} onClick={q.action} style={{
                        background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
                        borderRadius: '10px', padding: '8px 14px', cursor: 'pointer',
                        display: 'flex', alignItems: 'center', gap: '6px',
                        color: '#cbd5e1', fontSize: '0.8rem', fontWeight: 600,
                        transition: 'all 0.2s'
                      }}>
                        {q.emoji} {q.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* ── STATS CARDS ─────────────────────────────────────── */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
              {[
                {
                  label: 'Attendance', icon: <BarChart3 size={22} />, color: '#10b981',
                  bg: 'rgba(16,185,129,0.08)', border: 'rgba(16,185,129,0.15)',
                  value: attPct, sub: `${attendanceReport?.summary?.presentCount || 44} / ${attendanceReport?.summary?.totalClasses || 48} days`,
                  badge: 'Good Standing'
                },
                {
                  label: 'Subjects', icon: <BookMarked size={22} />, color: '#6366f1',
                  bg: 'rgba(99,102,241,0.08)', border: 'rgba(99,102,241,0.15)',
                  value: `${subjects.length}`, sub: 'Active this semester',
                  badge: 'Enrolled'
                },
                {
                  label: 'Upcoming Exams', icon: <Target size={22} />, color: '#f59e0b',
                  bg: 'rgba(245,158,11,0.08)', border: 'rgba(245,158,11,0.15)',
                  value: `${upcomingExams.length}`, sub: 'Next: June 12, 2026',
                  badge: 'Scheduled'
                },
                {
                  label: 'Assignments', icon: <ClipboardList size={22} />, color: '#ec4899',
                  bg: 'rgba(236,72,153,0.08)', border: 'rgba(236,72,153,0.15)',
                  value: `${pendingAssignments}`, sub: `${assignments.length - pendingAssignments} submitted`,
                  badge: 'Pending'
                },
              ].map((card, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                  style={{
                    background: card.bg, border: `1px solid ${card.border}`,
                    borderRadius: '20px', padding: '24px',
                    display: 'flex', flexDirection: 'column', gap: '12px',
                    position: 'relative', overflow: 'hidden', cursor: 'default'
                  }}>
                  {/* Icon top right */}
                  <div style={{
                    position: 'absolute', top: '20px', right: '20px',
                    width: '44px', height: '44px', borderRadius: '12px',
                    background: `rgba(${card.color === '#10b981' ? '16,185,129' : card.color === '#6366f1' ? '99,102,241' : card.color === '#f59e0b' ? '245,158,11' : '236,72,153'},0.15)`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: card.color
                  }}>
                    {card.icon}
                  </div>
                  <div>
                    <p style={{ fontSize: '0.78rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px', margin: 0 }}>
                      {card.label}
                    </p>
                    <h3 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#ffffff', margin: '6px 0 4px 0', lineHeight: 1 }}>
                      {card.value}
                    </h3>
                    <p style={{ fontSize: '0.8rem', color: '#64748b', margin: 0 }}>{card.sub}</p>
                  </div>
                  <span style={{
                    display: 'inline-flex', alignItems: 'center', gap: '5px',
                    background: `${card.color}18`, color: card.color,
                    borderRadius: '20px', padding: '3px 10px',
                    fontSize: '0.72rem', fontWeight: 700, width: 'fit-content'
                  }}>
                    <TrendingUp size={11} /> {card.badge}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* ── TODAY'S TIMETABLE ────────────────────────────────── */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ width: '4px', height: '22px', background: 'linear-gradient(180deg, #f59e0b, #ec4899)', borderRadius: '2px' }} />
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#ffffff', margin: 0 }}>Today's Timetable</h3>
                  <span style={dayBadgeStyle}>Monday</span>
                </div>
                <button onClick={() => setActiveTab('academic')} style={viewAllBtnStyle}>
                  Full Schedule <ChevronRight size={14} />
                </button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {routine.map((item, idx) => {
                  const colors = ['#6366f1', '#f59e0b', '#10b981', '#ec4899', '#a855f7'];
                  const c = colors[idx % colors.length];
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -15 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.08 }}
                      style={{
                        display: 'flex', alignItems: 'center', gap: '20px',
                        padding: '18px 24px',
                        background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(255,255,255,0.04)',
                        borderRadius: '14px', position: 'relative', overflow: 'hidden'
                      }}>
                      {/* Left accent */}
                      <div style={{ width: '4px', height: '44px', background: c, borderRadius: '4px', flexShrink: 0 }} />
                      {/* Period number */}
                      <div style={{
                        width: '36px', height: '36px', borderRadius: '10px',
                        background: `${c}18`, color: c, display: 'flex',
                        alignItems: 'center', justifyContent: 'center',
                        fontWeight: 800, fontSize: '1rem', flexShrink: 0
                      }}>
                        {idx + 1}
                      </div>
                      {/* Subject info */}
                      <div style={{ flex: 1 }}>
                        <h5 style={{ fontSize: '1rem', fontWeight: 700, color: '#ffffff', margin: 0 }}>{item.subject}</h5>
                        <p style={{ fontSize: '0.82rem', color: '#64748b', margin: '3px 0 0 0' }}>
                          {item.teacher} &bull; {item.room}
                        </p>
                      </div>
                      {/* Time */}
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#94a3b8', fontSize: '0.85rem', fontWeight: 600 }}>
                          <Clock size={13} /> {item.time}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* ── BOTTOM 3-COLUMN GRID ──────────────────────────────── */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>

              {/* Recent Results */}
              <div style={sectionCardStyle}>
                <div style={sectionCardHeaderStyle}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Award size={18} color="#6366f1" />
                    <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#ffffff', margin: 0 }}>Recent Results</h4>
                  </div>
                  <button onClick={() => setActiveTab('exams')} style={viewAllBtnStyle}>
                    View All <ChevronRight size={14} />
                  </button>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '16px' }}>
                  {results.map((res, i) => (
                    <div key={i} style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      padding: '12px 16px', background: 'rgba(255,255,255,0.015)',
                      borderRadius: '10px', border: '1px solid rgba(255,255,255,0.03)'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{
                          width: '8px', height: '8px', borderRadius: '50%', background: res.color, flexShrink: 0
                        }} />
                        <div>
                          <p style={{ fontSize: '0.88rem', fontWeight: 600, color: '#e2e8f0', margin: 0 }}>{res.subject}</p>
                          <p style={{ fontSize: '0.76rem', color: '#64748b', margin: '2px 0 0 0' }}>Score: {res.score}/100</p>
                        </div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{
                          fontSize: '0.78rem', fontWeight: 700, padding: '3px 10px',
                          borderRadius: '6px', background: `${res.color}18`, color: res.color
                        }}>{res.grade}</span>
                        <span style={{ ...statusPassStyle }}>{res.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Upcoming Exams + Announcements stacked */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

                {/* Upcoming Exams */}
                <div style={sectionCardStyle}>
                  <div style={sectionCardHeaderStyle}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Target size={18} color="#f59e0b" />
                      <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#ffffff', margin: 0 }}>Upcoming Exams</h4>
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '16px' }}>
                    {upcomingExams.map((exam, i) => (
                      <div key={i} style={{
                        padding: '12px 16px', background: 'rgba(245,158,11,0.04)',
                        border: '1px solid rgba(245,158,11,0.1)', borderRadius: '10px',
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                      }}>
                        <div>
                          <p style={{ fontSize: '0.88rem', fontWeight: 700, color: '#ffffff', margin: 0 }}>{exam.subject}</p>
                          <p style={{ fontSize: '0.76rem', color: '#64748b', margin: '3px 0 0 0' }}>
                            {exam.room} &bull; {exam.time}
                          </p>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <span style={{ fontSize: '0.72rem', background: 'rgba(245,158,11,0.12)', color: '#f59e0b', padding: '3px 8px', borderRadius: '6px', fontWeight: 600 }}>
                            {exam.type}
                          </span>
                          <p style={{ fontSize: '0.76rem', color: '#94a3b8', margin: '4px 0 0 0' }}>{exam.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Announcements */}
                <div style={sectionCardStyle}>
                  <div style={sectionCardHeaderStyle}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Megaphone size={18} color="#ec4899" />
                      <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#ffffff', margin: 0 }}>Recent Announcements</h4>
                    </div>
                    <button onClick={() => setActiveTab('news')} style={viewAllBtnStyle}>
                      View All <ChevronRight size={14} />
                    </button>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '16px' }}>
                    {announcements.map((ann, i) => (
                      <div key={i} style={{
                        padding: '12px 16px', background: 'rgba(255,255,255,0.012)',
                        border: `1px solid ${ann.color}22`, borderLeft: `3px solid ${ann.color}`,
                        borderRadius: '10px'
                      }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '4px' }}>
                          <p style={{ fontSize: '0.88rem', fontWeight: 700, color: '#ffffff', margin: 0, flex: 1, paddingRight: '8px' }}>{ann.title}</p>
                          <span style={{ fontSize: '0.68rem', background: `${ann.color}18`, color: ann.color, padding: '2px 8px', borderRadius: '20px', fontWeight: 700, whiteSpace: 'nowrap' }}>
                            {ann.category}
                          </span>
                        </div>
                        <p style={{ fontSize: '0.78rem', color: '#64748b', margin: 0 }}>{ann.summary}</p>
                        <span style={{ fontSize: '0.72rem', color: '#475569', marginTop: '6px', display: 'block' }}>{ann.date}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </motion.div>
        );

      // ============================================================
      // PROFILE
      // ============================================================
      case 'profile':
        const profileTabs = [
          { id: 'personal', label: 'Personal', icon: <User size={15} /> },
          { id: 'academic', label: 'Academic', icon: <BookCheck size={15} /> },
          { id: 'parents',  label: 'Parents',  icon: <Users size={15} /> },
          { id: 'security', label: 'Security',  icon: <Lock size={15} /> },
        ];

        const recentActivity = [
          { icon: <BookCheck size={14} />, text: 'Submitted assignment: Calculus Worksheet', time: '2 hrs ago', color: '#6366f1' },
          { icon: <CheckCircle size={14} />, text: 'Attendance marked Present — Monday', time: '5 hrs ago', color: '#10b981' },
          { icon: <Award size={14} />, text: 'Result published: Advanced Algebra — 88/100', time: '1 day ago', color: '#f59e0b' },
          { icon: <DollarSign size={14} />, text: 'Fee Invoice INV-0872 marked as Paid', time: '3 days ago', color: '#ec4899' },
          { icon: <MessageSquare size={14} />, text: 'SMS received: Attendance warning', time: '5 days ago', color: '#94a3b8' },
        ];

        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>

            {/* ── PROFILE HEADER ─────────────────────────────── */}
            <div style={{
              background: 'linear-gradient(135deg, rgba(245,158,11,0.1), rgba(236,72,153,0.06))',
              border: '1px solid rgba(245,158,11,0.15)',
              borderRadius: '24px', padding: '32px 36px',
              display: 'flex', alignItems: 'center', gap: '28px',
              flexWrap: 'wrap', position: 'relative', overflow: 'hidden'
            }}>
              {/* Glow orb */}
              <div style={{
                position: 'absolute', bottom: '-40px', right: '-40px',
                width: '180px', height: '180px',
                background: 'radial-gradient(circle, rgba(245,158,11,0.12) 0%, transparent 70%)',
                borderRadius: '50%', pointerEvents: 'none'
              }} />

              {/* Avatar */}
              <div style={{ position: 'relative', flexShrink: 0 }}>
                <div style={{
                  width: '88px', height: '88px', borderRadius: '50%',
                  background: 'linear-gradient(135deg, #f59e0b, #ec4899)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '2.2rem', fontWeight: 900, color: '#fff',
                  boxShadow: '0 8px 28px rgba(245,158,11,0.35)'
                }}>
                  {(user?.name || 'A').charAt(0).toUpperCase()}
                </div>
                <button style={{
                  position: 'absolute', bottom: 0, right: 0,
                  width: '26px', height: '26px', borderRadius: '50%',
                  background: '#f59e0b', border: '2px solid #090d16',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', color: '#000'
                }} onClick={() => triggerAlert('Photo upload coming soon!')}>
                  <Edit3 size={11} />
                </button>
              </div>

              {/* Name / Class */}
              <div style={{ flex: 1 }}>
                <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#ffffff', margin: '0 0 4px 0' }}>
                  {user?.name || 'Alice Johnson'}
                </h2>
                <p style={{ fontSize: '0.88rem', color: '#94a3b8', margin: '0 0 12px 0' }}>
                  {user?.email || 'alice@school.com'}
                </p>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  {[
                    { label: 'Grade 10-A', color: '#f59e0b' },
                    { label: 'Roll #101', color: '#6366f1' },
                    { label: 'Section A', color: '#10b981' },
                  ].map((tag, i) => (
                    <span key={i} style={{
                      background: `${tag.color}18`, color: tag.color,
                      border: `1px solid ${tag.color}30`,
                      borderRadius: '20px', padding: '3px 12px',
                      fontSize: '0.75rem', fontWeight: 700
                    }}>{tag.label}</span>
                  ))}
                </div>
              </div>

              {/* Quick Stats */}
              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                {[
                  { label: 'Attendance', value: '91.67%', color: '#10b981', icon: <BarChart3 size={16} /> },
                  { label: 'Subjects',   value: `${subjects.length}`, color: '#6366f1', icon: <BookMarked size={16} /> },
                  { label: 'Grade Avg',  value: 'B+', color: '#f59e0b', icon: <Award size={16} /> },
                ].map((stat, i) => (
                  <div key={i} style={{
                    padding: '14px 18px', textAlign: 'center',
                    background: 'rgba(255,255,255,0.04)',
                    border: `1px solid ${stat.color}22`,
                    borderRadius: '14px', minWidth: '90px'
                  }}>
                    <div style={{ color: stat.color, display: 'flex', justifyContent: 'center', marginBottom: '6px' }}>
                      {stat.icon}
                    </div>
                    <h4 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#fff', margin: 0 }}>{stat.value}</h4>
                    <p style={{ fontSize: '0.7rem', color: '#64748b', margin: '2px 0 0 0', fontWeight: 600 }}>{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* ── TABS + FORM + ACTIVITY ──────────────────────── */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '24px', alignItems: 'start' }}>

              {/* Left: tabs + form */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

                {/* Tab Pills */}
                <div style={{
                  display: 'flex', gap: '6px',
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(255,255,255,0.05)',
                  borderRadius: '14px', padding: '6px'
                }}>
                  {profileTabs.map(tab => (
                    <button key={tab.id} onClick={() => setProfileTab(tab.id)} style={{
                      flex: 1, padding: '10px 8px', border: 'none', borderRadius: '10px',
                      background: profileTab === tab.id
                        ? 'linear-gradient(135deg, rgba(245,158,11,0.2), rgba(236,72,153,0.15))'
                        : 'none',
                      color: profileTab === tab.id ? '#f59e0b' : '#64748b',
                      fontWeight: profileTab === tab.id ? 700 : 500,
                      fontSize: '0.82rem', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
                      borderBottom: profileTab === tab.id ? '2px solid #f59e0b' : '2px solid transparent',
                      transition: 'all 0.2s'
                    }}>
                      {tab.icon} {tab.label}
                    </button>
                  ))}
                </div>

                {/* Success Alert */}
                {success && (
                  <div style={alertSuccessStyle}>
                    <CheckCircle size={18} /><span>Profile updated successfully!</span>
                  </div>
                )}

                {/* Form Card */}
                <form onSubmit={handleProfileUpdate} style={{
                  background: 'rgba(255,255,255,0.015)',
                  border: '1px solid rgba(255,255,255,0.05)',
                  borderRadius: '20px', padding: '28px',
                  display: 'flex', flexDirection: 'column', gap: '20px'
                }}>

                  {/* ── PERSONAL TAB ── */}
                  {profileTab === 'personal' && (
                    <>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                        <Phone size={16} color="#f59e0b" />
                        <h4 style={{ color: '#fff', fontWeight: 700, fontSize: '1rem', margin: 0 }}>Personal Information</h4>
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                        <div>
                          <label style={labelStyle}>Full Name</label>
                          <input type="text" value={user?.name || 'Alice Johnson'} readOnly style={{ ...inputStyle, opacity: 0.5, cursor: 'not-allowed' }} />
                        </div>
                        <div>
                          <label style={labelStyle}>Email Address</label>
                          <input type="email" value={user?.email || 'alice@school.com'} readOnly style={{ ...inputStyle, opacity: 0.5, cursor: 'not-allowed' }} />
                        </div>
                        <div>
                          <label style={labelStyle}>Contact Phone</label>
                          <input type="text" value={studentPhone} onChange={(e) => setStudentPhone(e.target.value)} required style={inputStyle} />
                        </div>
                        <div>
                          <label style={labelStyle}>Date of Birth</label>
                          <input type="date" value={studentDOB} onChange={(e) => setStudentDOB(e.target.value)} style={inputStyle} />
                        </div>
                        <div>
                          <label style={labelStyle}>Blood Group</label>
                          <select value={studentBlood} onChange={(e) => setStudentBlood(e.target.value)} style={inputStyle}>
                            {['A+','A-','B+','B-','O+','O-','AB+','AB-'].map(b => <option key={b} value={b}>{b}</option>)}
                          </select>
                        </div>
                        <div>
                          <label style={labelStyle}>Nationality</label>
                          <input type="text" value={studentNationality} onChange={(e) => setStudentNationality(e.target.value)} style={inputStyle} />
                        </div>
                        <div style={{ gridColumn: 'span 2' }}>
                          <label style={labelStyle}>Residential Address</label>
                          <input type="text" value={studentAddress} onChange={(e) => setStudentAddress(e.target.value)} style={inputStyle} />
                        </div>
                      </div>
                    </>
                  )}

                  {/* ── ACADEMIC TAB ── */}
                  {profileTab === 'academic' && (
                    <>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                        <BookCheck size={16} color="#6366f1" />
                        <h4 style={{ color: '#fff', fontWeight: 700, fontSize: '1rem', margin: 0 }}>Academic Details</h4>
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                        {[
                          { label: 'Class / Grade', value: 'Grade 10-A' },
                          { label: 'Roll Number', value: '101' },
                          { label: 'Section', value: 'Section A' },
                          { label: 'Academic Year', value: '2025-2026' },
                          { label: 'Enrollment Date', value: 'June 01, 2023' },
                          { label: 'Student ID', value: 'STU-10A-101' },
                        ].map((field, i) => (
                          <div key={i}>
                            <label style={labelStyle}>{field.label}</label>
                            <input type="text" value={field.value} readOnly style={{ ...inputStyle, opacity: 0.5, cursor: 'not-allowed' }} />
                          </div>
                        ))}
                      </div>
                      <div style={{
                        background: 'rgba(99,102,241,0.06)', border: '1px solid rgba(99,102,241,0.15)',
                        borderRadius: '12px', padding: '16px',
                        display: 'flex', alignItems: 'center', gap: '12px'
                      }}>
                        <BadgeCheck size={18} color="#6366f1" />
                        <p style={{ fontSize: '0.85rem', color: '#94a3b8', margin: 0 }}>
                          Academic details are managed by the institution. Contact admin to update.
                        </p>
                      </div>
                    </>
                  )}

                  {/* ── PARENTS TAB ── */}
                  {profileTab === 'parents' && (
                    <>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                        <Users size={16} color="#10b981" />
                        <h4 style={{ color: '#fff', fontWeight: 700, fontSize: '1rem', margin: 0 }}>Parent / Guardian Info</h4>
                      </div>

                      <div style={{ background: 'rgba(255,255,255,0.02)', borderRadius: '14px', padding: '20px 20px 16px', border: '1px solid rgba(255,255,255,0.04)' }}>
                        <p style={{ fontSize: '0.75rem', color: '#f59e0b', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', margin: '0 0 14px 0' }}>👨 Father</p>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                          <div>
                            <label style={labelStyle}>Father's Full Name</label>
                            <input type="text" value={fatherName} onChange={(e) => setFatherName(e.target.value)} style={inputStyle} />
                          </div>
                          <div>
                            <label style={labelStyle}>Father's Phone</label>
                            <input type="text" value={fatherPhone} onChange={(e) => setFatherPhone(e.target.value)} style={inputStyle} />
                          </div>
                          <div style={{ gridColumn: 'span 2' }}>
                            <label style={labelStyle}>Father's Occupation</label>
                            <input type="text" value={fatherOccupation} onChange={(e) => setFatherOccupation(e.target.value)} style={inputStyle} />
                          </div>
                        </div>
                      </div>

                      <div style={{ background: 'rgba(255,255,255,0.02)', borderRadius: '14px', padding: '20px 20px 16px', border: '1px solid rgba(255,255,255,0.04)' }}>
                        <p style={{ fontSize: '0.75rem', color: '#ec4899', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', margin: '0 0 14px 0' }}>👩 Mother</p>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                          <div>
                            <label style={labelStyle}>Mother's Full Name</label>
                            <input type="text" value={motherName} onChange={(e) => setMotherName(e.target.value)} style={inputStyle} />
                          </div>
                          <div>
                            <label style={labelStyle}>Mother's Phone</label>
                            <input type="text" value={motherPhone} onChange={(e) => setMotherPhone(e.target.value)} style={inputStyle} />
                          </div>
                          <div style={{ gridColumn: 'span 2' }}>
                            <label style={labelStyle}>Mother's Occupation</label>
                            <input type="text" value={motherOccupation} onChange={(e) => setMotherOccupation(e.target.value)} style={inputStyle} />
                          </div>
                        </div>
                      </div>
                    </>
                  )}

                  {/* ── SECURITY TAB ── */}
                  {profileTab === 'security' && (
                    <>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                        <ShieldCheck size={16} color="#a855f7" />
                        <h4 style={{ color: '#fff', fontWeight: 700, fontSize: '1rem', margin: 0 }}>Change Password</h4>
                      </div>
                      <div style={{
                        background: 'rgba(168,85,247,0.06)', border: '1px solid rgba(168,85,247,0.15)',
                        borderRadius: '12px', padding: '14px 16px',
                        display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px'
                      }}>
                        <Lock size={16} color="#a855f7" />
                        <p style={{ fontSize: '0.82rem', color: '#94a3b8', margin: 0 }}>Use a strong password with at least 8 characters, numbers and symbols.</p>
                      </div>
                      {[
                        { label: 'Current Password', value: currentPassword, setter: setCurrentPassword },
                        { label: 'New Password',     value: newPassword,     setter: setNewPassword },
                        { label: 'Confirm Password', value: confirmPassword, setter: setConfirmPassword },
                      ].map((field, i) => (
                        <div key={i} style={{ position: 'relative' }}>
                          <label style={labelStyle}>{field.label}</label>
                          <input
                            type={showPassword ? 'text' : 'password'}
                            value={field.value}
                            onChange={(e) => field.setter(e.target.value)}
                            placeholder="••••••••"
                            style={inputStyle}
                          />
                          {i === 0 && (
                            <button type="button" onClick={() => setShowPassword(!showPassword)}
                              style={{
                                position: 'absolute', right: '14px', top: '38px',
                                background: 'none', border: 'none', color: '#64748b', cursor: 'pointer'
                              }}>
                              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                          )}
                        </div>
                      ))}
                    </>
                  )}

                  {/* Save Button */}
                  <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '4px' }}>
                    <button type="submit" disabled={loading || profileTab === 'academic'} style={{
                      background: profileTab === 'academic'
                        ? 'rgba(255,255,255,0.05)'
                        : 'linear-gradient(135deg, #f59e0b, #ec4899)',
                      color: profileTab === 'academic' ? '#475569' : '#fff',
                      border: 'none', padding: '13px 32px',
                      borderRadius: '12px', fontWeight: 700, fontSize: '0.9rem',
                      cursor: profileTab === 'academic' ? 'not-allowed' : 'pointer',
                      boxShadow: profileTab === 'academic' ? 'none' : '0 8px 20px rgba(245,158,11,0.25)',
                      display: 'flex', alignItems: 'center', gap: '8px', transition: 'all 0.2s'
                    }}>
                      <CheckCircle size={16} />
                      {loading ? 'Saving...' : profileTab === 'security' ? 'Update Password' : 'Save Changes'}
                    </button>
                  </div>
                </form>
              </div>

              {/* Right: Recent Activity */}
              <div style={{
                background: 'rgba(255,255,255,0.015)',
                border: '1px solid rgba(255,255,255,0.05)',
                borderRadius: '20px', padding: '24px',
                position: 'sticky', top: '20px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
                  <Activity size={16} color="#f59e0b" />
                  <h4 style={{ color: '#fff', fontWeight: 700, fontSize: '0.95rem', margin: 0 }}>Recent Activity</h4>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0px' }}>
                  {recentActivity.map((act, i) => (
                    <div key={i} style={{
                      display: 'flex', gap: '12px', alignItems: 'flex-start',
                      paddingBottom: i < recentActivity.length - 1 ? '16px' : '0',
                      marginBottom: i < recentActivity.length - 1 ? '0' : '0',
                      borderBottom: i < recentActivity.length - 1 ? '1px solid rgba(255,255,255,0.03)' : 'none',
                      position: 'relative'
                    }}>
                      {/* Timeline dot */}
                      <div style={{
                        width: '30px', height: '30px', borderRadius: '8px', flexShrink: 0,
                        background: `${act.color}18`, color: act.color,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        marginTop: '2px'
                      }}>
                        {act.icon}
                      </div>
                      <div style={{ paddingTop: '2px' }}>
                        <p style={{ fontSize: '0.82rem', color: '#e2e8f0', margin: '0 0 4px 0', lineHeight: 1.4 }}>{act.text}</p>
                        <span style={{ fontSize: '0.7rem', color: '#475569', fontWeight: 600 }}>{act.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        );

      // ============================================================
      // ACADEMIC
      // ============================================================
      case 'academic':
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <div>
              <h3 style={sectionHeadingStyle}>Class Routine Timetable</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginTop: '12px' }}>
                {routine.map((item, idx) => (
                  <div key={idx} style={cardStyle}>
                    <span style={badgeStyle}>{item.day}</span>
                    <h4 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#ffffff', margin: '12px 0 6px 0' }}>{item.subject}</h4>
                    <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Time: {item.time}</p>
                    <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Room: {item.room}</p>
                  </div>
                ))}
              </div>
            </div>
            {attendanceReport && (
              <div>
                <h3 style={sectionHeadingStyle}>My Daily Attendance Logs</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginTop: '12px', marginBottom: '24px' }}>
                  <div style={{ padding: '20px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <span style={labelStyle}>Attendance Rate</span>
                    <h4 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#10b981', marginTop: '4px' }}>{attendanceReport.summary.attendancePercentage}</h4>
                  </div>
                  <div style={{ padding: '20px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <span style={labelStyle}>Days Present</span>
                    <h4 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#ffffff', marginTop: '4px' }}>{attendanceReport.summary.presentCount} / {attendanceReport.summary.totalClasses}</h4>
                  </div>
                  <div style={{ padding: '20px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <span style={labelStyle}>Days Absent</span>
                    <h4 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#ef4444', marginTop: '4px' }}>{attendanceReport.summary.absentCount} days</h4>
                  </div>
                </div>
                <div style={tableContainerStyle}>
                  <table style={tableStyle}>
                    <thead>
                      <tr style={tableHeaderRowStyle}>
                        <th style={thStyle}>Date</th>
                        <th style={thStyle}>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {attendanceReport.records.map((rec, idx) => (
                        <tr key={idx} style={trStyle}>
                          <td style={tdStyle}>{rec.date}</td>
                          <td style={tdStyle}>
                            <span style={rec.status === 'Present' ? statusPaidStyle : statusUnpaidStyle}>{rec.status}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </motion.div>
        );

      // ============================================================
      // ELEARNING
      // ============================================================
      case 'elearning':
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} style={paneContainerStyle}>
            <h3 style={sectionHeadingStyle}>E-Learning Activity Gateway</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '20px' }}>
              {courses.map((crs) => (
                <div key={crs.id} style={courseRowStyle}>
                  <div>
                    <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#ffffff' }}>{crs.courseName}</h4>
                    <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Instructor: {crs.instructor} &bull; Code: {crs.code}</span>
                  </div>
                  <button onClick={() => triggerAlert(`Launching course workspace for ${crs.courseName}...`)} className="btn btn-primary" style={{ padding: '8px 16px', borderRadius: '8px', fontSize: '0.85rem' }}>
                    Access Workspace
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        );

      // ============================================================
      // EXAMS
      // ============================================================
      case 'exams':
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h3 style={sectionHeadingStyle}>Academic Results Scorecard</h3>
            <div style={tableContainerStyle}>
              <table style={tableStyle}>
                <thead>
                  <tr style={tableHeaderRowStyle}>
                    <th style={thStyle}>Subject Name</th>
                    <th style={thStyle}>Marks Obtained</th>
                    <th style={thStyle}>Grade</th>
                    <th style={thStyle}>Outcome</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((res, idx) => (
                    <tr key={idx} style={trStyle}>
                      <td style={tdStyle}>{res.subject}</td>
                      <td style={tdStyle}>{res.score} / 100</td>
                      <td style={tdStyle}><span style={badgeTealStyle}>{res.grade}</span></td>
                      <td style={tdStyle}><span style={statusPaidStyle}>{res.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        );

      // ============================================================
      // FINANCE
      // ============================================================
      case 'finance':
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h3 style={sectionHeadingStyle}>My Tuition Fee Invoices</h3>
            <div style={tableContainerStyle}>
              <table style={tableStyle}>
                <thead>
                  <tr style={tableHeaderRowStyle}>
                    <th style={thStyle}>Invoice ID</th>
                    <th style={thStyle}>Description</th>
                    <th style={thStyle}>Amount</th>
                    <th style={thStyle}>Due Date</th>
                    <th style={thStyle}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={trStyle}>
                    <td style={tdStyle}>INV-1029</td>
                    <td style={tdStyle}>Tuition Fee - June 2026</td>
                    <td style={tdStyle}>$150</td>
                    <td style={tdStyle}>June 10, 2026</td>
                    <td style={tdStyle}><span style={statusUnpaidStyle}>Unpaid</span></td>
                  </tr>
                  <tr style={trStyle}>
                    <td style={tdStyle}>INV-0872</td>
                    <td style={tdStyle}>Library Deposit</td>
                    <td style={tdStyle}>$25</td>
                    <td style={tdStyle}>May 01, 2026</td>
                    <td style={tdStyle}><span style={statusPaidStyle}>Paid</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </motion.div>
        );

      // ============================================================
      // LOGISTICS
      // ============================================================
      case 'logistics':
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <div>
              <h3 style={sectionHeadingStyle}>My Hostel Accommodation</h3>
              <div style={{ ...paneContainerStyle, marginTop: '12px' }}>
                <h4 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#ffffff' }}>{hostelRoom.hostel}</h4>
                <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginTop: '6px' }}>Room No: {hostelRoom.roomNumber} &bull; Status: {hostelRoom.status}</p>
              </div>
            </div>
            <div>
              <h3 style={sectionHeadingStyle}>Library Books Access</h3>
              <div style={tableContainerStyle}>
                <table style={tableStyle}>
                  <thead>
                    <tr style={tableHeaderRowStyle}>
                      <th style={thStyle}>Book Title</th>
                      <th style={thStyle}>Author</th>
                      <th style={thStyle}>Copies Available</th>
                    </tr>
                  </thead>
                  <tbody>
                    {books.length === 0 ? (
                      <tr><td colSpan={3} style={{ ...tdStyle, textAlign: 'center' }}>No books in inventory.</td></tr>
                    ) : (
                      books.map((b, idx) => (
                        <tr key={idx} style={trStyle}>
                          <td style={tdStyle}>{b.title}</td>
                          <td style={tdStyle}>{b.author}</td>
                          <td style={tdStyle}>{b.copies} copies</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        );

      // ============================================================
      // QUESTIONS
      // ============================================================
      case 'questions':
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h3 style={sectionHeadingStyle}>Question Bank Practice</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {questionBank.map((q) => (
                <div key={q.id} style={courseRowStyle}>
                  <div>
                    <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#ffffff' }}>{q.text}</h4>
                    <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Type: {q.type} &bull; Category: {q.category}</span>
                  </div>
                  <button onClick={() => triggerAlert('Starting question practice workspace...')} className="btn btn-primary" style={{ padding: '8px 16px', borderRadius: '8px', fontSize: '0.85rem' }}>
                    Practice
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        );

      // ============================================================
      // SMS
      // ============================================================
      case 'sms':
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h3 style={sectionHeadingStyle}>SMS Notifications Received</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {smsLogs.map((log, idx) => (
                <div key={idx} style={smsRowStyle}>
                  <span style={{ fontSize: '0.8rem', color: '#6366f1', fontWeight: 600, display: 'block', marginBottom: '8px' }}>Received on: {log.date}</span>
                  <p style={{ color: '#ffffff', fontSize: '0.92rem', lineHeight: 1.5 }}>{log.message}</p>
                </div>
              ))}
            </div>
          </motion.div>
        );

      // ============================================================
      // CERTIFICATES
      // ============================================================
      case 'certificates':
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h3 style={sectionHeadingStyle}>My Achievement Certificates</h3>
            {certificates.map((cert) => (
              <div key={cert.id} style={courseRowStyle}>
                <div>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#ffffff' }}>{cert.title}</h4>
                  <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Issued: {cert.issueDate}</span>
                </div>
                <button onClick={() => triggerAlert('Downloading certificate document...')} className="btn btn-primary" style={{ padding: '10px 20px', borderRadius: '8px', fontSize: '0.85rem' }}>
                  Download Document
                </button>
              </div>
            ))}
          </motion.div>
        );

      // ============================================================
      // NEWS
      // ============================================================
      case 'news':
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h3 style={sectionHeadingStyle}>Frontend News & Announcements</h3>
            {announcements.map((art, idx) => (
              <div key={idx} style={smsRowStyle}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontSize: '0.8rem', color: art.color, fontWeight: 700 }}>{art.category} &bull; {art.date}</span>
                </div>
                <h4 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#ffffff', marginBottom: '8px' }}>{art.title}</h4>
                <p style={{ color: '#94a3b8', fontSize: '0.92rem', lineHeight: 1.6 }}>{art.summary}</p>
              </div>
            ))}
          </motion.div>
        );
    }
  };

  return (
    <div style={{ display: 'flex', background: '#090d16', minHeight: '100vh', color: '#f8fafc', fontFamily: "'Poppins', sans-serif" }}
      onClick={() => showNotifications && setShowNotifications(false)}>

      {/* Global alert toast */}
      <AnimatePresence>
        {alertText && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} style={alertFloatStyle}>
            <CheckCircle size={18} /><span>{alertText}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── SIDEBAR ─────────────────────────────────────────── */}
      <aside style={{
        width: '260px', borderRight: '1px solid rgba(255,255,255,0.05)',
        background: 'rgba(9,13,22,0.6)', backdropFilter: 'blur(12px)',
        padding: '36px 20px', display: 'flex', flexDirection: 'column',
        justifyContent: 'space-between', flexShrink: 0, overflowY: 'auto'
      }}>
        <div>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '40px' }}>
            <div style={{
              background: 'linear-gradient(135deg, #f59e0b, #ec4899)',
              width: '38px', height: '38px', borderRadius: '10px',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <GraduationCap size={20} color="#fff" />
            </div>
            <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff' }}>Student Portal</span>
          </div>

          {/* Nav */}
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {[
              { id: 'dashboard', name: 'Dashboard', icon: BarChart3 },
              { id: 'profile', name: 'My Profile', icon: User },
              { id: 'academic', name: 'Academic Info', icon: Calendar },
              { id: 'elearning', name: 'E-Learning', icon: Compass },
              { id: 'exams', name: 'Exam Results', icon: Award },
              { id: 'finance', name: 'Tuition Fees', icon: DollarSign },
              { id: 'logistics', name: 'Logistics', icon: Home },
              { id: 'questions', name: 'Question Bank', icon: FileText },
              { id: 'sms', name: 'SMS Received', icon: MessageSquare },
              { id: 'certificates', name: 'Certificates', icon: Star },
              { id: 'news', name: 'Announcements', icon: Megaphone },
            ].map((link) => {
              const IconComp = link.icon;
              const isActive = activeTab === link.id;
              return (
                <button key={link.id} onClick={() => setActiveTab(link.id)} style={{
                  display: 'flex', alignItems: 'center', gap: '12px',
                  width: '100%', padding: '10px 14px', border: 'none',
                  borderRadius: '10px',
                  background: isActive ? 'rgba(245,158,11,0.1)' : 'none',
                  borderLeft: isActive ? '3px solid #f59e0b' : '3px solid transparent',
                  color: isActive ? '#f59e0b' : '#94a3b8',
                  fontWeight: isActive ? 700 : 500, fontSize: '0.88rem',
                  textAlign: 'left', cursor: 'pointer', transition: 'all 0.2s'
                }}>
                  <IconComp size={16} /> {link.name}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom profile */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '38px', height: '38px', borderRadius: '50%',
              background: 'linear-gradient(135deg, #f59e0b, #ec4899)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 700, color: '#fff', fontSize: '1rem'
            }}>
              {(user?.name || 'S').charAt(0)}
            </div>
            <div>
              <h5 style={{ fontSize: '0.88rem', fontWeight: 700, color: '#ffffff', margin: 0 }}>{user?.name || 'Demo Student'}</h5>
              <p style={{ fontSize: '0.72rem', color: '#94a3b8', margin: 0 }}>Grade 10-A</p>
            </div>
          </div>
          <button onClick={handleLogout} style={{
            background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)',
            width: '34px', height: '34px', borderRadius: '8px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', color: '#94a3b8'
          }} title="Log Out">
            <LogOut size={15} />
          </button>
        </div>
      </aside>

      {/* ── MAIN CONTENT ────────────────────────────────────── */}
      <main style={{ flex: 1, padding: '40px 52px', overflowY: 'auto', position: 'relative' }}>
        {/* Breadcrumb header (non-dashboard tabs) */}
        {activeTab !== 'dashboard' && (
          <div style={{ marginBottom: '36px' }}>
            <button onClick={() => setActiveTab('dashboard')} style={{
              background: 'none', border: 'none', color: '#64748b', cursor: 'pointer',
              fontSize: '0.8rem', padding: 0, display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px'
            }}>
              ← Dashboard
            </button>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#ffffff', textTransform: 'capitalize', margin: 0 }}>
              {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
            </h2>
          </div>
        )}

        {renderTabContent()}
      </main>
    </div>
  );
}

// ── Shared styles ──────────────────────────────────────────────
const sectionCardStyle = {
  background: 'rgba(255,255,255,0.015)',
  border: '1px solid rgba(255,255,255,0.05)',
  borderRadius: '20px', padding: '24px'
};

const sectionCardHeaderStyle = {
  display: 'flex', justifyContent: 'space-between', alignItems: 'center'
};

const viewAllBtnStyle = {
  background: 'none', border: 'none', color: '#6366f1',
  fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer',
  display: 'flex', alignItems: 'center', gap: '4px', padding: 0
};

const dayBadgeStyle = {
  background: 'rgba(245,158,11,0.1)', color: '#f59e0b',
  fontSize: '0.75rem', fontWeight: 700, padding: '3px 10px',
  borderRadius: '20px'
};

const statusPassStyle = {
  fontSize: '0.72rem', padding: '2px 8px', borderRadius: '6px',
  background: 'rgba(16,185,129,0.1)', color: '#10b981', fontWeight: 700
};

const paneContainerStyle = {
  padding: '32px', background: 'rgba(255,255,255,0.02)',
  border: '1px solid rgba(255,255,255,0.05)', borderRadius: '20px'
};

const sectionHeadingStyle = {
  fontSize: '1.5rem', fontWeight: 700, color: '#ffffff', marginBottom: '16px'
};

const labelStyle = {
  display: 'block', fontSize: '0.85rem', color: '#94a3b8', fontWeight: 500, marginBottom: '8px'
};

const inputStyle = {
  width: '100%', padding: '14px 16px',
  background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.05)',
  borderRadius: '12px', color: '#ffffff', fontSize: '0.95rem'
};

const cardStyle = {
  padding: '24px', background: 'rgba(255,255,255,0.02)',
  border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px'
};

const badgeStyle = {
  fontSize: '0.8rem', fontWeight: 600, background: 'rgba(245,158,11,0.1)',
  color: '#f59e0b', padding: '4px 10px', borderRadius: '6px', display: 'inline-block'
};

const courseRowStyle = {
  padding: '20px 24px', background: 'rgba(255,255,255,0.01)',
  border: '1px solid rgba(255,255,255,0.03)', borderRadius: '14px',
  display: 'flex', justifyContent: 'space-between', alignItems: 'center'
};

const smsRowStyle = {
  padding: '24px', background: 'rgba(255,255,255,0.01)',
  border: '1px solid rgba(255,255,255,0.03)', borderRadius: '16px'
};

const tableContainerStyle = {
  background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.04)',
  borderRadius: '16px', overflow: 'hidden'
};

const tableStyle = { width: '100%', borderCollapse: 'collapse', textAlign: 'left' };

const tableHeaderRowStyle = {
  background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid rgba(255,255,255,0.05)'
};

const thStyle = { padding: '16px 24px', color: '#94a3b8', fontWeight: 600, fontSize: '0.88rem' };

const tdStyle = { padding: '16px 24px', color: '#ffffff', fontSize: '0.92rem' };

const trStyle = { borderBottom: '1px solid rgba(255,255,255,0.02)', transition: 'background 0.2s' };

const statusPaidStyle = {
  fontSize: '0.8rem', padding: '4px 10px', borderRadius: '6px',
  background: 'rgba(16,185,129,0.1)', color: '#10b981', fontWeight: 600
};

const statusUnpaidStyle = {
  fontSize: '0.8rem', padding: '4px 10px', borderRadius: '6px',
  background: 'rgba(239,68,68,0.1)', color: '#ef4444', fontWeight: 600
};

const badgeTealStyle = {
  fontSize: '0.8rem', padding: '4px 10px', borderRadius: '6px',
  background: 'rgba(20,184,166,0.1)', color: '#20b8a6', fontWeight: 600
};

const alertSuccessStyle = {
  display: 'flex', alignItems: 'center', gap: '12px', padding: '16px',
  background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)',
  borderRadius: '12px', color: '#10b981', fontSize: '0.95rem', marginBottom: '20px'
};

const alertFloatStyle = {
  position: 'fixed', top: '40px', right: '40px',
  background: '#10b981', color: '#fff', padding: '16px 28px',
  borderRadius: '12px', boxShadow: '0 10px 25px rgba(16,185,129,0.3)',
  display: 'flex', alignItems: 'center', gap: '12px',
  fontWeight: 600, zIndex: 1000
};
