import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { studentService, adminService } from '../../services/api';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, Calendar, BookOpen, FileText, LogOut, CheckCircle, 
  Clock, Award, DollarSign, Home, MessageSquare, Compass, Info, Send, GraduationCap, Settings
} from 'lucide-react';

export default function ParentDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard'); // dashboard, child-profile, academic, elearning, exams, finance, logistics, messages, certificates, parent-profile
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // Parent Profile Fields
  const [parentPhone, setParentPhone] = useState('+1-555-0199');
  const [parentAddress, setParentAddress] = useState('742 Evergreen Terrace, Springfield');

  // Datasets for testing & display
  const child = {
    name: 'Alice Johnson',
    email: 'student@school.com',
    rollNumber: 101,
    className: 'Grade 10-A',
    teacher: 'Calista Lockman',
    attendanceRate: '91.67%'
  };

  const schedule = [
    { day: 'Monday', subject: 'Advanced Mathematics', time: '09:00 AM - 10:30 AM', room: 'Room 302' },
    { day: 'Monday', subject: 'Physics Lab', time: '11:00 AM - 12:30 PM', room: 'Lab B' },
    { day: 'Tuesday', subject: 'English Literature', time: '10:00 AM - 11:30 AM', room: 'Room 101' }
  ];

  const results = [
    { subject: 'Advanced Algebra', score: 88, grade: 'A', status: 'Passed' },
    { subject: 'Electromagnetism', score: 72, grade: 'B', status: 'Passed' }
  ];

  const fees = [
    { invoiceNo: 'INV-1029', description: 'Tuition Fee - June 2026', amount: 150, dueDate: 'June 10, 2026', status: 'Unpaid' },
    { invoiceNo: 'INV-0872', description: 'Library Deposit', amount: 25, dueDate: 'May 01, 2026', status: 'Paid' }
  ];

  const books = [
    { title: 'Calculus Volume 1', author: 'James Stewart', issueDate: 'May 20, 2026', status: 'Borrowed' },
    { title: 'Introduction to Quantum Physics', author: 'Richard Feynman', issueDate: 'May 15, 2026', status: 'Returned' }
  ];

  const routes = [
    { routeName: 'Route 5 - North Sector', vehicleNumber: 'Bus #12', stopName: 'Evergreen Blvd Stop', time: '07:45 AM' }
  ];

  const smsLogs = [
    { message: 'Attendance warning: Alice Johnson was absent on 2026-05-31', date: 'May 31, 2026', status: 'Received' },
    { message: 'Notice: Tuition Fee Invoice INV-1029 is now due.', date: 'May 25, 2026', status: 'Received' }
  ];

  const certificates = [
    { id: 'cert-1', title: 'Academic Excellence Merit', issueDate: 'June 02, 2026', status: 'Available' }
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 2500);
    }, 1000);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'child-profile':
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} style={paneContainerStyle}>
            <h3 style={sectionHeadingStyle}>Child Profile Summary</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '40px', marginTop: '20px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
                <div style={childAvatarBigStyle}>A</div>
                <div style={{ textAlign: 'center' }}>
                  <h4 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#ffffff' }}>{child.name}</h4>
                  <span style={{ fontSize: '0.85rem', color: '#6366f1', fontWeight: 600 }}>{child.className}</span>
                </div>
              </div>
              <div style={detailsGridStyle}>
                <div>
                  <span style={labelStyle}>Email Address</span>
                  <p style={valStyle}>{child.email}</p>
                </div>
                <div>
                  <span style={labelStyle}>Roll Number</span>
                  <p style={valStyle}>{child.rollNumber}</p>
                </div>
                <div>
                  <span style={labelStyle}>Class Teacher</span>
                  <p style={valStyle}>{child.teacher}</p>
                </div>
                <div>
                  <span style={labelStyle}>Attendance Percentage</span>
                  <p style={{ ...valStyle, color: '#10b981' }}>{child.attendanceRate}</p>
                </div>
              </div>
            </div>
          </motion.div>
        );

      case 'academic':
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h3 style={sectionHeadingStyle}>Class Schedule & Timetable</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
              {schedule.map((item, idx) => (
                <div key={idx} style={cardStyle}>
                  <span style={badgeStyle}>{item.day}</span>
                  <h4 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#ffffff', margin: '12px 0 6px 0' }}>{item.subject}</h4>
                  <p style={{ fontSize: '0.85rem', color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Clock size={14} /> {item.time}
                  </p>
                  <p style={{ fontSize: '0.85rem', color: '#94a3b8', marginTop: '12px', borderTop: '1px solid rgba(255,255,255,0.03)', paddingTop: '10px' }}>
                    Classroom: <span style={{ color: '#ffffff', fontWeight: 600 }}>{item.room}</span>
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        );

      case 'elearning':
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} style={paneContainerStyle}>
            <h3 style={sectionHeadingStyle}>E-Learning Activities</h3>
            <p style={{ color: '#94a3b8', marginBottom: '24px' }}>Alice is currently enrolled in online courses:</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={courseRowStyle}>
                <div>
                  <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#ffffff' }}>Intro to Web Development</h4>
                  <span style={{ fontSize: '0.75rem', color: '#6366f1', fontWeight: 600 }}>COURSE CODE: E-WEB1</span>
                </div>
                <span style={statusPaidStyle}>Active Access</span>
              </div>
              <div style={courseRowStyle}>
                <div>
                  <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#ffffff' }}>Practical Mechanics</h4>
                  <span style={{ fontSize: '0.75rem', color: '#6366f1', fontWeight: 600 }}>COURSE CODE: E-MECH2</span>
                </div>
                <span style={statusPaidStyle}>Active Access</span>
              </div>
            </div>
          </motion.div>
        );

      case 'exams':
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h3 style={sectionHeadingStyle}>Examination Report Card</h3>
            <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                  <tr style={{ background: 'rgba(255,255,255,0.03)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <th style={thStyle}>Subject Name</th>
                    <th style={thStyle}>Marks Obtained</th>
                    <th style={thStyle}>Grade</th>
                    <th style={thStyle}>Outcome</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((res, idx) => (
                    <tr key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)' }}>
                      <td style={tdStyle}>{res.subject}</td>
                      <td style={tdStyle}>{res.score} / 100</td>
                      <td style={tdStyle}><span style={badgeTealStyle}>{res.grade}</span></td>
                      <td style={tdStyle}>
                        <span style={statusPaidStyle}>{res.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        );

      case 'finance':
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h3 style={sectionHeadingStyle}>Fee Payment Invoices</h3>
            <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                  <tr style={{ background: 'rgba(255,255,255,0.03)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <th style={thStyle}>Invoice ID</th>
                    <th style={thStyle}>Description</th>
                    <th style={thStyle}>Amount</th>
                    <th style={thStyle}>Due Date</th>
                    <th style={thStyle}>Payment Status</th>
                  </tr>
                </thead>
                <tbody>
                  {fees.map((invoice, idx) => (
                    <tr key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)' }}>
                      <td style={tdStyle}>{invoice.invoiceNo}</td>
                      <td style={tdStyle}>{invoice.description}</td>
                      <td style={tdStyle}>${invoice.amount}</td>
                      <td style={tdStyle}>{invoice.dueDate}</td>
                      <td style={tdStyle}>
                        <span style={invoice.status === 'Paid' ? statusPaidStyle : statusUnpaidStyle}>{invoice.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        );

      case 'logistics':
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            {/* Hostel Accommodation */}
            <div>
              <h3 style={sectionHeadingStyle}>Hostel Details</h3>
              <div style={{ ...paneContainerStyle, marginTop: '12px' }}>
                <span style={badgeStyle}>Mixed Dormitory B</span>
                <h4 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#ffffff', margin: '12px 0 6px 0' }}>Room 202</h4>
                <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Status: Assigned (Girls Dorm Room)</p>
              </div>
            </div>

            {/* Library issues */}
            <div>
              <h3 style={sectionHeadingStyle}>Library Book Issues</h3>
              <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', overflow: 'hidden', marginTop: '12px' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ background: 'rgba(255,255,255,0.03)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      <th style={thStyle}>Book Title</th>
                      <th style={thStyle}>Author</th>
                      <th style={thStyle}>Issue Date</th>
                      <th style={thStyle}>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {books.map((b, idx) => (
                      <tr key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)' }}>
                        <td style={tdStyle}>{b.title}</td>
                        <td style={tdStyle}>{b.author}</td>
                        <td style={tdStyle}>{b.issueDate}</td>
                        <td style={tdStyle}>
                          <span style={b.status === 'Returned' ? statusPaidStyle : statusUnpaidStyle}>{b.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Transport details */}
            <div>
              <h3 style={sectionHeadingStyle}>School Transport Route</h3>
              {routes.map((rt, idx) => (
                <div key={idx} style={{ ...paneContainerStyle, marginTop: '12px' }}>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#ffffff' }}>{rt.routeName}</h4>
                  <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginTop: '8px' }}>
                    Vehicle: <span style={{ color: '#fff' }}>{rt.vehicleNumber}</span> &bull; Assigned Stop: <span style={{ color: '#fff' }}>{rt.stopName}</span>
                  </p>
                  <p style={{ color: '#f59e0b', fontSize: '0.85rem', fontWeight: 600, marginTop: '12px' }}>Pickup Time: {rt.time}</p>
                </div>
              ))}
            </div>
          </motion.div>
        );

      case 'messages':
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h3 style={sectionHeadingStyle}>SMS Notifications Received</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {smsLogs.map((log, idx) => (
                <div key={idx} style={smsRowStyle}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ fontSize: '0.85rem', color: '#6366f1', fontWeight: 600 }}>{log.date}</span>
                    <span style={statusPaidStyle}>{log.status}</span>
                  </div>
                  <p style={{ color: '#ffffff', fontSize: '0.92rem', lineHeight: 1.5 }}>{log.message}</p>
                </div>
              ))}
            </div>
          </motion.div>
        );

      case 'certificates':
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h3 style={sectionHeadingStyle}>Academic Certificates Download</h3>
            {certificates.map((cert) => (
              <div key={cert.id} style={courseRowStyle}>
                <div>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#ffffff' }}>{cert.title}</h4>
                  <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Issued on: {cert.issueDate}</span>
                </div>
                <button 
                  onClick={() => triggerAlert('success', 'Starting certificate PDF download...')}
                  className="btn btn-primary"
                  style={{ padding: '10px 20px', borderRadius: '8px', fontSize: '0.85rem', display: 'flex', gap: '6px', alignItems: 'center' }}
                >
                  Download Certificate
                </button>
              </div>
            ))}
          </motion.div>
        );

      case 'parent-profile':
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} style={{ maxWidth: '600px' }}>
            <h3 style={sectionHeadingStyle}>Parent Portal profile</h3>
            {success && (
              <div style={alertSuccessStyle}>
                <CheckCircle size={20} />
                <span>Profile info updated successfully!</span>
              </div>
            )}
            <form onSubmit={handleProfileSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '24px' }}>
              <div>
                <label style={labelStyle}>Contact phone number</label>
                <input 
                  type="text" 
                  value={parentPhone} 
                  onChange={(e) => setParentPhone(e.target.value)} 
                  required
                  style={inputStyle} 
                />
              </div>
              <div>
                <label style={labelStyle}>Permanent Home Address</label>
                <input 
                  type="text" 
                  value={parentAddress} 
                  onChange={(e) => setParentAddress(e.target.value)} 
                  required
                  style={inputStyle} 
                />
              </div>
              <button 
                type="submit" 
                disabled={loading}
                className="btn btn-primary"
                style={{ padding: '14px', borderRadius: '12px', cursor: loading ? 'not-allowed' : 'pointer' }}
              >
                {loading ? 'Updating Details...' : 'Save Profile Changes'}
              </button>
            </form>
          </motion.div>
        );

      default:
        // Dashboard summary page
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            {/* Top Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px' }}>
              <div style={{ padding: '28px', background: 'linear-gradient(135deg, rgba(16,185,129,0.06), rgba(16,185,129,0.01))', border: '1px solid rgba(16,185,129,0.1)', borderRadius: '20px' }}>
                <span style={{ color: '#10b981', display: 'block', fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>Child attendance</span>
                <h4 style={{ fontSize: '2rem', fontWeight: 800, color: '#ffffff', marginTop: '8px' }}>{child.attendanceRate} Overall</h4>
              </div>
              <div style={{ padding: '28px', background: 'linear-gradient(135deg, rgba(239,68,68,0.06), rgba(239,68,68,0.01))', border: '1px solid rgba(239,68,68,0.1)', borderRadius: '20px' }}>
                <span style={{ color: '#ef4444', display: 'block', fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>Outstanding Fees</span>
                <h4 style={{ fontSize: '2rem', fontWeight: 800, color: '#ffffff', marginTop: '8px' }}>$150 USD Due</h4>
              </div>
              <div style={{ padding: '28px', background: 'linear-gradient(135deg, rgba(99,102,241,0.06), rgba(99,102,241,0.01))', border: '1px solid rgba(99,102,241,0.1)', borderRadius: '20px' }}>
                <span style={{ color: '#6366f1', display: 'block', fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>Enrolled Division</span>
                <h4 style={{ fontSize: '2rem', fontWeight: 800, color: '#ffffff', marginTop: '8px' }}>{child.className}</h4>
              </div>
            </div>

            {/* Child summary */}
            <div style={paneContainerStyle}>
              <h4 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#ffffff', marginBottom: '16px' }}>Academic Ward Overview</h4>
              <p style={{ color: '#94a3b8', lineHeight: 1.6 }}>
                Your child, <strong>{child.name}</strong>, is enrolled in <strong>{child.className}</strong>. The class teacher is <strong>{child.teacher}</strong>.
                Alice currently has <strong>{fees.filter(f => f.status === 'Unpaid').length} unpaid fee invoices</strong> and <strong>{certificates.length} available certificates</strong> to download.
              </p>
            </div>
          </motion.div>
        );
    }
  };

  // Helper alert notifier
  const [alertText, setAlertText] = useState('');
  const triggerAlert = (type, text) => {
    setAlertText(text);
    setTimeout(() => setAlertText(''), 3000);
  };

  return (
    <div style={{ display: 'flex', background: '#090d16', minHeight: '100vh', color: '#f8fafc' }}>
      
      {/* Global alert bar */}
      <AnimatePresence>
        {alertText && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} style={alertFloatStyle}>
            <CheckCircle size={18} />
            <span>{alertText}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Side bar Navigation */}
      <aside style={{
        width: '280px',
        borderRight: '1px solid rgba(255,255,255,0.05)',
        background: 'rgba(9, 13, 22, 0.4)',
        padding: '40px 24px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        flexShrink: 0
      }}>
        <div>
          {/* Logo Brand */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '48px' }}>
            <div style={{
              background: 'linear-gradient(135deg, #f59e0b, #ec4899)',
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <GraduationCap size={20} color="#fff" />
            </div>
            <div>
              <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff' }}>Parent Portal</span>
            </div>
          </div>

          {/* Nav links */}
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {[
              { id: 'dashboard', name: 'Dashboard', icon: User },
              { id: 'child-profile', name: 'Child Profile', icon: User },
              { id: 'academic', name: 'Academic Routine', icon: Calendar },
              { id: 'elearning', name: 'E-Learning', icon: Compass },
              { id: 'exams', name: 'Exam Results', icon: Award },
              { id: 'finance', name: 'Fee Payments', icon: DollarSign },
              { id: 'logistics', name: 'Logistics Info', icon: Home },
              { id: 'messages', name: 'Messages & SMS', icon: MessageSquare },
              { id: 'certificates', name: 'Certificates', icon: Award },
              { id: 'parent-profile', name: 'Parent Profile', icon: Settings }
            ].map((link) => {
              const IconComp = link.icon;
              const isActive = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => setActiveTab(link.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    width: '100%',
                    padding: '12px 18px',
                    border: 'none',
                    borderRadius: '12px',
                    background: isActive ? 'rgba(245, 158, 11, 0.1)' : 'none',
                    borderLeft: isActive ? '3px solid #f59e0b' : 'none',
                    color: isActive ? '#f59e0b' : '#94a3b8',
                    fontWeight: 600,
                    fontSize: '0.92rem',
                    textAlign: 'left',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  <IconComp size={18} />
                  {link.name}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Profile Card Bottom */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.05)',
          paddingTop: '24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '40px', height: '40px', borderRadius: '50%',
              background: 'linear-gradient(135deg, #f59e0b, #ec4899)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 700, color: '#fff', fontSize: '1rem'
            }}>
              P
            </div>
            <div>
              <h5 style={{ fontSize: '0.92rem', fontWeight: 700, color: '#ffffff' }}>Robert Johnson</h5>
              <p style={{ fontSize: '0.75rem', color: '#94a3b8' }}>parent@school.com</p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            style={{
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(255,255,255,0.05)',
              width: '36px', height: '36px', borderRadius: '10px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', color: '#94a3b8'
            }}
            title="Log Out"
          >
            <LogOut size={16} />
          </button>
        </div>
      </aside>

      {/* Main Workspace Panels */}
      <main style={{ flex: 1, padding: '48px 64px', overflowY: 'auto' }}>
        
        {/* Portal Breadcrumbs */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
          <div>
            <span style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '1px' }}>
              Family Access Gateway
            </span>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#ffffff', textTransform: 'capitalize' }}>
              {activeTab === 'child-profile' ? 'Child Academic Profile' : `${activeTab.replace('-', ' ')} Panel`}
            </h2>
          </div>
          <div style={{
            padding: '8px 16px',
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid rgba(255,255,255,0.05)',
            borderRadius: '10px',
            fontSize: '0.85rem',
            color: '#94a3b8',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }} />
            Connected Tenant
          </div>
        </div>

        {/* Content Box */}
        {renderTabContent()}
      </main>
    </div>
  );
}

// Inlined Vanilla CSS Styles matching our ultra-premium glassmorphism theme
const paneContainerStyle = {
  padding: '32px',
  background: 'rgba(255,255,255,0.02)',
  border: '1px solid rgba(255,255,255,0.05)',
  borderRadius: '20px'
};

const sectionHeadingStyle = {
  fontSize: '1.5rem',
  fontWeight: 700,
  color: '#ffffff',
  marginBottom: '16px'
};

const childAvatarBigStyle = {
  width: '100px',
  height: '100px',
  borderRadius: '50%',
  background: 'linear-gradient(135deg, #f59e0b, #ec4899)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontWeight: 800,
  color: '#ffffff',
  fontSize: '3rem'
};

const detailsGridStyle = {
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '24px'
};

const labelStyle = {
  display: 'block',
  fontSize: '0.8rem',
  color: '#94a3b8',
  fontWeight: 500,
  marginBottom: '6px'
};

const valStyle = {
  fontSize: '1.1rem',
  fontWeight: 700,
  color: '#ffffff'
};

const cardStyle = {
  padding: '24px',
  background: 'rgba(255,255,255,0.02)',
  border: '1px solid rgba(255,255,255,0.05)',
  borderRadius: '16px'
};

const badgeStyle = {
  fontSize: '0.8rem',
  fontWeight: 600,
  background: 'rgba(245,158,11,0.1)',
  color: '#f59e0b',
  padding: '4px 10px',
  borderRadius: '6px',
  display: 'inline-block'
};

const courseRowStyle = {
  padding: '20px 24px',
  background: 'rgba(255,255,255,0.01)',
  border: '1px solid rgba(255,255,255,0.03)',
  borderRadius: '14px',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center'
};

const smsRowStyle = {
  padding: '24px',
  background: 'rgba(255,255,255,0.01)',
  border: '1px solid rgba(255,255,255,0.03)',
  borderRadius: '16px'
};

const thStyle = {
  padding: '16px 24px',
  color: '#94a3b8',
  fontWeight: 600,
  fontSize: '0.88rem'
};

const tdStyle = {
  padding: '16px 24px',
  color: '#ffffff',
  fontSize: '0.92rem'
};

const statusPaidStyle = {
  fontSize: '0.8rem',
  padding: '4px 10px',
  borderRadius: '6px',
  background: 'rgba(16,185,129,0.1)',
  color: '#10b981',
  fontWeight: 600
};

const statusUnpaidStyle = {
  fontSize: '0.8rem',
  padding: '4px 10px',
  borderRadius: '6px',
  background: 'rgba(239,68,68,0.1)',
  color: '#ef4444',
  fontWeight: 600
};

const badgeTealStyle = {
  fontSize: '0.8rem',
  padding: '4px 10px',
  borderRadius: '6px',
  background: 'rgba(20,184,166,0.1)',
  color: '#20b8a6',
  fontWeight: 600
};

const inputStyle = {
  width: '100%',
  padding: '14px 16px',
  background: 'rgba(255,255,255,0.01)',
  border: '1px solid rgba(255,255,255,0.05)',
  borderRadius: '12px',
  color: '#ffffff',
  fontSize: '0.95rem',
  marginTop: '6px'
};

const alertSuccessStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  padding: '16px',
  background: 'rgba(16, 185, 129, 0.1)',
  border: '1px solid rgba(16, 185, 129, 0.2)',
  borderRadius: '12px',
  color: '#10b981',
  fontSize: '0.95rem',
  marginBottom: '20px'
};

const alertFloatStyle = {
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
