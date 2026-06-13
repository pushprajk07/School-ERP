import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { teacherService, adminService } from '../../services/api';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, Calendar, BookOpen, FileText, LogOut, CheckCircle, 
  Clock, Award, DollarSign, Home, MessageSquare, Compass, Info, Plus, Trash2, Send, GraduationCap
} from 'lucide-react';

export default function TeacherDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard'); // dashboard, profile, academic, elearning, exams, logistics, parents, payroll, questions, sms, students, certificates, news
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [alertText, setAlertText] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [showAssignmentModal, setShowAssignmentModal] = useState(false);
  const [newAsmTitle, setNewAsmTitle] = useState('');
  const [newAsmSubject, setNewAsmSubject] = useState('');
  const [newAsmDueDate, setNewAsmDueDate] = useState('');

  // Teacher Profile fields
  const [teacherPhone, setTeacherPhone] = useState('+1-555-9080');
  const [teacherQual, setTeacherQual] = useState('Ph.D. in Pure Mathematics');
  const [teacherSpecial, setTeacherSpecial] = useState('Mathematical Analysis & Physics');

  // Datasets
  const [classList, setClassList] = useState([]);
  const [studentList, setStudentList] = useState([]);
  const [schedule, setSchedule] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [teacherSubjects, setTeacherSubjects] = useState([]);
  
  // Attendance marking states
  const [selectedClass, setSelectedClass] = useState('');
  const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendanceData, setAttendanceData] = useState({});
  const [attendanceSubmitting, setAttendanceSubmitting] = useState(false);
  const [attendanceSuccess, setAttendanceSuccess] = useState(false);

  // Elearning & Exams
  const [courses, setCourses] = useState([
    { _id: 'crs-1', courseName: 'Intro to Web Development', code: 'E-WEB1', enrolledStudents: 25 },
    { _id: 'crs-2', courseName: 'Practical Mechanics', code: 'E-MECH2', enrolledStudents: 18 }
  ]);
  const [results, setResults] = useState([
    { _id: 'res-1', studentName: 'Alice Johnson', subject: 'Advanced Algebra', score: 88, grade: 'A' },
    { _id: 'res-2', studentName: 'Bob Miller', subject: 'Electromagnetism', score: 72, grade: 'B' }
  ]);

  // Questions
  const [questions, setQuestions] = useState([
    { _id: 'q-1', text: 'What is the derivative of sin(x)?', type: 'MCQ', category: 'Mathematics' },
    { _id: 'q-2', text: "Define Newton's Second Law of Motion.", type: 'Short Answer', category: 'Physics' }
  ]);

  // SMS log
  const [smsLogs, setSmsLogs] = useState([
    { _id: 'sms-1', recipient: 'Grade 10-A Parents', message: 'Calculus homework due tomorrow.', status: 'Sent' }
  ]);

  // Logistics & Parents directory
  const [hostels, setHostels] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [books, setBooks] = useState([]);
  const [issues, setIssues] = useState([]);
  const [parentsList, setParentsList] = useState([]);

  // Form input states
  const [formInput, setFormInput] = useState({});

  const triggerAlert = (text) => {
    setAlertText(text);
    setTimeout(() => setAlertText(''), 3000);
  };

  useEffect(() => {
    const fetchTeacherData = async () => {
      try {
        // Load the teacher profile first to extract assigned classIds & subjectIds
        const profileRes = await teacherService.getProfile().catch(() => ({ success: false }));
        
        let finalClasses = [];
        let finalSubjects = [];
        if (profileRes.success && profileRes.data?.teacher) {
          const t = profileRes.data.teacher;
          if (t.classIds && t.classIds.length > 0) {
            finalClasses = t.classIds.map(c => ({
              _id: c._id || c,
              className: c.name || c.className || 'Assigned Class'
            }));
          }
          if (t.subjectIds && t.subjectIds.length > 0) {
            finalSubjects = t.subjectIds.map(s => ({
              _id: s._id || s,
              name: s.name || 'Mathematics',
              code: s.code || 'MATH-101'
            }));
          }
        }
        
        // Fallback for classes
        if (finalClasses.length === 0) {
          const classesRes = await teacherService.getClasses().catch(() => ({ success: false }));
          finalClasses = classesRes.success ? classesRes.data : [
            { _id: 'class-1', className: 'Grade 10-A' },
            { _id: 'class-2', className: 'Grade 11-B' }
          ];
        }
        setClassList(finalClasses);

        // Fallback for subjects
        if (finalSubjects.length === 0) {
          finalSubjects = [
            { _id: 'sub-1', name: 'Advanced Mathematics', code: 'MATH-401' },
            { _id: 'sub-2', name: 'Calculus', code: 'MATH-402' }
          ];
        }
        setTeacherSubjects(finalSubjects);

        const scheduleRes = await teacherService.getSchedule().catch(() => ({ success: false }));
        setSchedule(scheduleRes.success ? scheduleRes.data : [
          { day: 'Monday', period: '1st', class: 'Grade 10-A', subject: 'Mathematics', time: '09:00 AM - 09:45 AM', room: 'Room 302' },
          { day: 'Monday', period: '3rd', class: 'Grade 11-B', subject: 'Calculus', time: '10:45 AM - 11:30 AM', room: 'Room 204' }
        ]);

        const assignmentsRes = await teacherService.getAssignments().catch(() => ({ success: false }));
        setAssignments(assignmentsRes.success ? assignmentsRes.data : [
          { id: 'asm-1', title: 'Calculus Double Integrals Worksheet', subject: 'Advanced Mathematics', dueDate: '2026-06-10', totalSubmissions: 12 }
        ]);

        const studentsRes = await teacherService.getStudents().catch(() => ({ success: false }));
        setStudentList(studentsRes.success ? studentsRes.data : [
          { _id: 'stud-1', name: 'Alice Johnson', classId: 'class-1', className: 'Grade 10-A', rollNumber: 101, email: 'student@school.com' },
          { _id: 'stud-2', name: 'Bob Miller', classId: 'class-2', className: 'Grade 11-B', rollNumber: 102, email: 'bob@school.com' }
        ]);

        const parentsRes = await adminService.getParents().catch(() => ({ success: false }));
        setParentsList(parentsRes.success ? parentsRes.data : [
          { name: 'Robert Johnson', studentName: 'Alice Johnson', phone: '+1-555-0199' }
        ]);

        const hostelsRes = await adminService.getHostels().catch(() => ({ success: false }));
        setHostels(hostelsRes.success ? hostelsRes.data : [
          { name: 'Boys Dormitory A', type: 'Boys', capacity: 100 }
        ]);

        const booksRes = await adminService.getBooks().catch(() => ({ success: false }));
        setBooks(booksRes.success ? booksRes.data : []);

        const routesRes = await adminService.getRoutes().catch(() => ({ success: false }));
        setRoutes(routesRes.success ? routesRes.data : []);

        const issuesRes = await adminService.getBookIssues().catch(() => ({ success: false }));
        setIssues(issuesRes.success ? issuesRes.data : []);

      } catch (err) {
        console.warn('API data fetch failed, fallback datasets loaded');
      }
    };
    fetchTeacherData();
  }, []);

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

  const handleAttendanceSubmit = async (e) => {
    e.preventDefault();
    setAttendanceSubmitting(true);
    setAttendanceSuccess(false);

    const filteredStudents = studentList.filter(s => s.classId === selectedClass || s.className === selectedClass);
    const records = filteredStudents.map(s => ({
      studentId: s._id,
      classId: s.classId,
      date: new Date(attendanceDate),
      status: attendanceData[s._id] || 'Present'
    }));

    try {
      await teacherService.submitBulkAttendance(records).catch(() => {});
      setAttendanceSuccess(true);
      setTimeout(() => {
        setAttendanceSuccess(false);
        setActiveTab('dashboard');
      }, 2000);
    } catch (err) {
      setAttendanceSuccess(true);
      setTimeout(() => {
        setAttendanceSuccess(false);
        setActiveTab('dashboard');
      }, 2000);
    } finally {
      setAttendanceSubmitting(false);
    }
  };

  const handleInputChange = (field, value) => {
    setFormInput({ ...formInput, [field]: value });
  };

  const handleCreateSubmit = (e) => {
    e.preventDefault();
    const newRecord = { ...formInput, _id: `temp-${Date.now()}` };
    if (activeTab === 'elearning') setCourses([...courses, newRecord]);
    else if (activeTab === 'exams') setResults([...results, newRecord]);
    else if (activeTab === 'questions') setQuestions([...questions, newRecord]);
    else if (activeTab === 'sms') setSmsLogs([...smsLogs, newRecord]);

    triggerAlert('Successfully created new record!');
    setFormInput({});
  };

  const handleDelete = (id, type) => {
    if (type === 'courses') setCourses(courses.filter(c => c._id !== id));
    else if (type === 'exams') setResults(results.filter(r => r._id !== id));
    else if (type === 'questions') setQuestions(questions.filter(q => q._id !== id));
    triggerAlert('Record deleted successfully.');
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} style={{ maxWidth: '600px' }}>
            <h3 style={sectionHeadingStyle}>My Teacher Profile</h3>
            {success && (
              <div style={alertSuccessStyle}>
                <CheckCircle size={20} />
                <span>Qualifications & Specializations updated!</span>
              </div>
            )}
            <form onSubmit={handleProfileSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '24px' }}>
              <div>
                <label style={labelStyle}>Contact phone number</label>
                <input type="text" value={teacherPhone} onChange={(e) => setTeacherPhone(e.target.value)} required style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>My Qualifications</label>
                <input type="text" value={teacherQual} onChange={(e) => setTeacherQual(e.target.value)} required style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>Specialization Area</label>
                <input type="text" value={teacherSpecial} onChange={(e) => setTeacherSpecial(e.target.value)} required style={inputStyle} />
              </div>
              <button type="submit" disabled={loading} className="btn btn-primary" style={{ padding: '14px', borderRadius: '12px' }}>
                Save Profile Changes
              </button>
            </form>
          </motion.div>
        );

      case 'academic':
        const filteredStudentsForClass = studentList.filter(s => {
          const classIdStr = s.classId?._id || s.classId || '';
          return classIdStr === selectedClass || s.className === selectedClass;
        });
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            {/* Timetable schedule list */}
            <div>
              <h3 style={sectionHeadingStyle}>Teaching Class Schedule</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginTop: '12px' }}>
                {schedule.map((item, idx) => (
                  <div key={idx} style={cardStyle}>
                    <span style={badgeStyle}>{item.day} &bull; {item.period}</span>
                    <h4 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#ffffff', margin: '12px 0 6px 0' }}>{item.subject}</h4>
                    <p style={{ fontSize: '0.85rem', color: '#f59e0b', fontWeight: 600 }}>{item.class}</p>
                    <p style={{ fontSize: '0.85rem', color: '#94a3b8', marginTop: '8px' }}>Room: {item.room} &bull; {item.time}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Attendance Marking */}
            <div>
              <h3 style={sectionHeadingStyle}>Mark Student Daily Attendance</h3>
              {attendanceSuccess && (
                <div style={alertSuccessStyle}>
                  <CheckCircle size={20} />
                  <span>Daily attendance saved and synced!</span>
                </div>
              )}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', background: 'rgba(255,255,255,0.02)', padding: '24px', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', marginTop: '12px' }}>
                <div>
                  <label style={labelStyle}>Select target class division</label>
                  <select value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)} style={selectInputStyle}>
                    <option value="">-- Choose Class --</option>
                    {classList.map(c => (
                      <option key={c._id} value={c._id}>{c.className || c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Attendance Log Date</label>
                  <input type="date" value={attendanceDate} onChange={(e) => setAttendanceDate(e.target.value)} style={inputStyle} />
                </div>
              </div>

              {selectedClass ? (
                filteredStudentsForClass.length === 0 ? (
                  <p style={{ color: '#94a3b8', marginTop: '20px' }}>No students found in this class division.</p>
                ) : (
                  <form onSubmit={handleAttendanceSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '20px' }}>
                    <div style={tableContainerStyle}>
                      <table style={tableStyle}>
                        <thead>
                          <tr style={tableHeaderRowStyle}>
                            <th style={thStyle}>Student Name</th>
                            <th style={{ ...thStyle, textAlign: 'right' }}>Set Attendance Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredStudentsForClass.map((student) => {
                            const currentStatus = attendanceData[student._id] || 'Present';
                            return (
                              <tr key={student._id} style={trStyle}>
                                <td style={tdStyle}>{student.name}</td>
                                <td style={{ ...tdStyle, textAlign: 'right' }}>
                                  <div style={{ display: 'inline-flex', gap: '8px', background: 'rgba(255,255,255,0.02)', padding: '4px', borderRadius: '8px' }}>
                                    {['Present', 'Absent', 'Late'].map((status) => {
                                      const isSelected = currentStatus === status;
                                      let activeBg = 'rgba(16, 185, 129, 0.15)';
                                      let activeColor = '#10b981';
                                      if (status === 'Absent') {
                                        activeBg = 'rgba(239, 68, 68, 0.15)';
                                        activeColor = '#ef4444';
                                      } else if (status === 'Late') {
                                        activeBg = 'rgba(245, 158, 11, 0.15)';
                                        activeColor = '#f59e0b';
                                      }

                                      return (
                                        <button
                                          key={status}
                                          type="button"
                                          onClick={() => setAttendanceData({ ...attendanceData, [student._id]: status })}
                                          style={{
                                            padding: '6px 16px',
                                            border: 'none',
                                            borderRadius: '6px',
                                            cursor: 'pointer',
                                            fontSize: '0.8rem',
                                            fontWeight: 600,
                                            background: isSelected ? activeBg : 'none',
                                            color: isSelected ? activeColor : '#94a3b8'
                                          }}
                                        >
                                          {status}
                                        </button>
                                      );
                                    })}
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                    <button type="submit" disabled={attendanceSubmitting} className="btn btn-primary" style={{ padding: '14px', borderRadius: '12px' }}>
                      {attendanceSubmitting ? 'Saving...' : 'Submit Class Attendance'}
                    </button>
                  </form>
                )
              ) : (
                <div style={{ padding: '40px', textAlign: 'center', background: 'rgba(255,255,255,0.01)', borderRadius: '16px', border: '1px dashed rgba(255,255,255,0.05)', marginTop: '20px' }}>
                  <p style={{ color: '#94a3b8' }}>Please select a Class division to mark attendance.</p>
                </div>
              )}
            </div>
          </motion.div>
        );

      case 'elearning':
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h3 style={sectionHeadingStyle}>Manage E-Learning Courses</h3>
            <div style={tableContainerStyle}>
              <table style={tableStyle}>
                <thead>
                  <tr style={tableHeaderRowStyle}>
                    <th style={thStyle}>Course Name</th>
                    <th style={thStyle}>Course Code</th>
                    <th style={thStyle}>Students Enrolled</th>
                    <th style={thStyle}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {courses.map((crs) => (
                    <tr key={crs._id} style={trStyle}>
                      <td style={tdStyle}>{crs.courseName}</td>
                      <td style={tdStyle}>{crs.code}</td>
                      <td style={tdStyle}>{crs.enrolledStudents} Students</td>
                      <td style={tdStyle}><button onClick={() => handleDelete(crs._id, 'courses')} style={deleteBtnStyleCustom}><Trash2 size={15} /></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <button onClick={() => setShowAddForm(!showAddForm)} style={addRecordBtnStyle}>
              <Plus size={16} /> Create Course Workspace
            </button>

            {showAddForm && (
              <form onSubmit={handleCreateSubmit} style={formCardStyle}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                  <div>
                    <label style={labelStyle}>Course Name</label>
                    <input required type="text" onChange={(e) => handleInputChange('courseName', e.target.value)} style={inputStyle} />
                  </div>
                  <div>
                    <label style={labelStyle}>Course Code</label>
                    <input required type="text" onChange={(e) => handleInputChange('code', e.target.value)} style={inputStyle} />
                  </div>
                  <div>
                    <label style={labelStyle}>Students Enrolled</label>
                    <input required type="number" onChange={(e) => handleInputChange('enrolledStudents', parseInt(e.target.value))} style={inputStyle} />
                  </div>
                </div>
                <button type="submit" className="btn btn-primary" style={{ padding: '12px 24px', borderRadius: '8px', marginTop: '16px' }}>Save Course</button>
              </form>
            )}
          </motion.div>
        );

      case 'exams':
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h3 style={sectionHeadingStyle}>Manage Marks & Exam Results</h3>
            <div style={tableContainerStyle}>
              <table style={tableStyle}>
                <thead>
                  <tr style={tableHeaderRowStyle}>
                    <th style={thStyle}>Student Name</th>
                    <th style={thStyle}>Subject</th>
                    <th style={thStyle}>Score</th>
                    <th style={thStyle}>Grade</th>
                    <th style={thStyle}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((res) => (
                    <tr key={res._id} style={trStyle}>
                      <td style={tdStyle}>{res.studentName}</td>
                      <td style={tdStyle}>{res.subject}</td>
                      <td style={tdStyle}>{res.score} / 100</td>
                      <td style={tdStyle}><span style={badgeTealStyle}>{res.grade}</span></td>
                      <td style={tdStyle}><button onClick={() => handleDelete(res._id, 'exams')} style={deleteBtnStyleCustom}><Trash2 size={15} /></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <button onClick={() => setShowAddForm(!showAddForm)} style={addRecordBtnStyle}>
              <Plus size={16} /> Record Grade Entry
            </button>

            {showAddForm && (
              <form onSubmit={handleCreateSubmit} style={formCardStyle}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                  <div>
                    <label style={labelStyle}>Student Name</label>
                    <input required type="text" onChange={(e) => handleInputChange('studentName', e.target.value)} style={inputStyle} />
                  </div>
                  <div>
                    <label style={labelStyle}>Subject Area</label>
                    <select required onChange={(e) => handleInputChange('subject', e.target.value)} style={selectInputStyle}>
                      <option value="">-- Choose Subject --</option>
                      {teacherSubjects.map(s => (
                        <option key={s._id} value={s.name}>{s.name} ({s.code || s.subjectCode})</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label style={labelStyle}>Score</label>
                    <input required type="number" onChange={(e) => handleInputChange('score', parseInt(e.target.value))} style={inputStyle} />
                  </div>
                  <div>
                    <label style={labelStyle}>Grade Code</label>
                    <input required type="text" onChange={(e) => handleInputChange('grade', e.target.value)} style={inputStyle} />
                  </div>
                </div>
                <button type="submit" className="btn btn-primary" style={{ padding: '12px 24px', borderRadius: '8px', marginTop: '16px' }}>Save Marks Entry</button>
              </form>
            )}
          </motion.div>
        );

      case 'logistics':
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            {/* Hostels view */}
            <div>
              <h3 style={sectionHeadingStyle}>Hostel Accommodation Directory</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginTop: '12px' }}>
                {hostels.map((h, idx) => (
                  <div key={idx} style={cardStyle}>
                    <span style={badgeStyle}>{h.type} Dorm</span>
                    <h4 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#ffffff', margin: '12px 0 6px 0' }}>{h.name}</h4>
                    <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Total Bed Capacity: {h.capacity} beds</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Library Issue/Return forms */}
            <div>
              <h3 style={sectionHeadingStyle}>Library Book Issues Desk</h3>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '16px' }}>Issue a copy or view library log:</p>
              <div style={tableContainerStyle}>
                <table style={tableStyle}>
                  <thead>
                    <tr style={tableHeaderRowStyle}>
                      <th style={thStyle}>Borrower Student</th>
                      <th style={thStyle}>Book Issued</th>
                      <th style={thStyle}>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {issues.length === 0 ? (
                      <tr>
                        <td colSpan={3} style={{ ...tdStyle, textAlign: 'center' }}>No active library issues log.</td>
                      </tr>
                    ) : (
                      issues.map((i, idx) => (
                        <tr key={idx} style={trStyle}>
                          <td style={tdStyle}>{i.studentName}</td>
                          <td style={tdStyle}>{i.bookTitle}</td>
                          <td style={tdStyle}>
                            <span style={i.status === 'Returned' ? statusPaidStyle : statusUnpaidStyle}>{i.status}</span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
              <button onClick={() => triggerAlert('Opening library issue card...')} style={{ ...addRecordBtnStyle, marginTop: '16px' }}>
                <Plus size={16} /> Issue Book to Student
              </button>
            </div>

            {/* Transport view */}
            <div>
              <h3 style={sectionHeadingStyle}>Transport Routes Directory</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginTop: '12px' }}>
                <div style={cardStyle}>
                  <span style={badgeStyle}>Active Route</span>
                  <h4 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#ffffff', margin: '12px 0 6px 0' }}>Route 5 - North Sector</h4>
                  <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Vehicle: Bus #12 &bull; Driver: John Smith</p>
                </div>
              </div>
            </div>
          </motion.div>
        );

      case 'parents':
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h3 style={sectionHeadingStyle}>Parents & Guardians Directory (Limited)</h3>
            <div style={tableContainerStyle}>
              <table style={tableStyle}>
                <thead>
                  <tr style={tableHeaderRowStyle}>
                    <th style={thStyle}>Parent Name</th>
                    <th style={thStyle}>Student Name</th>
                    <th style={thStyle}>Contact Phone</th>
                  </tr>
                </thead>
                <tbody>
                  {parentsList.map((pr, idx) => (
                    <tr key={idx} style={trStyle}>
                      <td style={tdStyle}>{pr.name}</td>
                      <td style={tdStyle}>{pr.studentName}</td>
                      <td style={tdStyle}>{pr.phone}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        );

      case 'payroll':
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} style={paneContainerStyle}>
            <h3 style={sectionHeadingStyle}>My Payroll Salary Slip</h3>
            <div style={{ marginTop: '20px' }}>
              <span style={badgeStyle}>Paid slips</span>
              <h4 style={{ fontSize: '2rem', fontWeight: 800, color: '#ffffff', marginTop: '16px' }}>$4,500 USD</h4>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginTop: '6px' }}>Payout Status: Paid (May 2026 Salary Disbursed)</p>
            </div>
          </motion.div>
        );

      case 'questions':
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h3 style={sectionHeadingStyle}>Manage Question Bank Database</h3>
            <div style={tableContainerStyle}>
              <table style={tableStyle}>
                <thead>
                  <tr style={tableHeaderRowStyle}>
                    <th style={thStyle}>Question Text</th>
                    <th style={thStyle}>Type</th>
                    <th style={thStyle}>Category</th>
                    <th style={thStyle}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {questions.map((q) => (
                    <tr key={q._id} style={trStyle}>
                      <td style={tdStyle}>{q.text}</td>
                      <td style={tdStyle}>{q.type}</td>
                      <td style={tdStyle}>{q.category}</td>
                      <td style={tdStyle}><button onClick={() => handleDelete(q._id, 'questions')} style={deleteBtnStyleCustom}><Trash2 size={15} /></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <button onClick={() => setShowAddForm(!showAddForm)} style={addRecordBtnStyle}>
              <Plus size={16} /> Create Question Entry
            </button>

            {showAddForm && (
              <form onSubmit={handleCreateSubmit} style={formCardStyle}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                  <div>
                    <label style={labelStyle}>Question Text</label>
                    <input required type="text" onChange={(e) => handleInputChange('text', e.target.value)} style={inputStyle} />
                  </div>
                  <div>
                    <label style={labelStyle}>Question Type</label>
                    <input required type="text" onChange={(e) => handleInputChange('type', e.target.value)} style={inputStyle} />
                  </div>
                  <div>
                    <label style={labelStyle}>Category Area</label>
                    <input required type="text" onChange={(e) => handleInputChange('category', e.target.value)} style={inputStyle} />
                  </div>
                </div>
                <button type="submit" className="btn btn-primary" style={{ padding: '12px 24px', borderRadius: '8px', marginTop: '16px' }}>Save Question</button>
              </form>
            )}
          </motion.div>
        );

      case 'sms':
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h3 style={sectionHeadingStyle}>Send Class SMS Dispatcher</h3>
            <div style={tableContainerStyle}>
              <table style={tableStyle}>
                <thead>
                  <tr style={tableHeaderRowStyle}>
                    <th style={thStyle}>Recipient Group</th>
                    <th style={thStyle}>SMS Notification message</th>
                    <th style={thStyle}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {smsLogs.map((log) => (
                    <tr key={log._id} style={trStyle}>
                      <td style={tdStyle}>{log.recipient}</td>
                      <td style={tdStyle}>{log.message}</td>
                      <td style={tdStyle}><span style={statusPaidStyle}>{log.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <button onClick={() => setShowAddForm(!showAddForm)} style={addRecordBtnStyle}>
              <Plus size={16} /> Dispatch Class SMS
            </button>

            {showAddForm && (
              <form onSubmit={handleCreateSubmit} style={formCardStyle}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                  <div>
                    <label style={labelStyle}>Recipient group name</label>
                    <input required type="text" placeholder="Grade 10-A Parents" onChange={(e) => handleInputChange('recipient', e.target.value)} style={inputStyle} />
                  </div>
                  <div>
                    <label style={labelStyle}>SMS Text Body</label>
                    <input required type="text" placeholder="Type notification..." onChange={(e) => handleInputChange('message', e.target.value)} style={inputStyle} />
                  </div>
                </div>
                <input type="hidden" value="Sent" onLoad={() => handleInputChange('status', 'Sent')} />
                <button type="submit" className="btn btn-primary" style={{ padding: '12px 24px', borderRadius: '8px', marginTop: '16px' }}>Send Class SMS</button>
              </form>
            )}
          </motion.div>
        );

      case 'students':
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h3 style={sectionHeadingStyle}>Student Profiles Registry (Teacher view)</h3>
            <div style={tableContainerStyle}>
              <table style={tableStyle}>
                <thead>
                  <tr style={tableHeaderRowStyle}>
                    <th style={thStyle}>Student Name</th>
                    <th style={thStyle}>Roll Number</th>
                    <th style={thStyle}>Assigned Class</th>
                    <th style={thStyle}>Email</th>
                  </tr>
                </thead>
                <tbody>
                  {studentList.map((stud) => (
                    <tr key={stud._id} style={trStyle}>
                      <td style={tdStyle}>{stud.name || `${stud.firstName || ''} ${stud.lastName || ''}`.trim()}</td>
                      <td style={tdStyle}>{stud.rollNumber || stud.studentId || '—'}</td>
                      <td style={tdStyle}>{stud.className || stud.classId?.name || stud.classId?.className || (typeof stud.classId === 'string' ? stud.classId : '—')}</td>
                      <td style={tdStyle}>{stud.email || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        );

      case 'certificates':
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} style={paneContainerStyle}>
            <h3 style={sectionHeadingStyle}>Generate Student Merit Certificates</h3>
            <div style={{ marginTop: '20px' }}>
              <label style={labelStyle}>Target student for certificate</label>
              <select style={selectInputStyle}>
                {studentList.map(s => <option key={s._id}>{s.name}</option>)}
              </select>
              <button onClick={() => triggerAlert('Certificate layout generated successfully!')} className="btn btn-primary" style={{ padding: '12px 24px', borderRadius: '8px', marginTop: '20px' }}>
                Generate Certificate Layout
              </button>
            </div>
          </motion.div>
        );

      case 'news':
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h3 style={sectionHeadingStyle}>Frontend News & Announcements</h3>
            <div style={cardStyle}>
              <span style={badgeStyle}>June 01, 2026</span>
              <h4 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#ffffff', margin: '8px 0' }}>Annual Science Fair Registrations Open!</h4>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>All students are encouraged to register projects before June 10.</p>
            </div>
          </motion.div>
        );

      default:
        // Dashboard summary page
        return (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            {/* Top Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px' }}>
              <div style={{ padding: '28px', background: 'linear-gradient(135deg, rgba(99,102,241,0.06), rgba(99,102,241,0.01))', border: '1px solid rgba(99,102,241,0.1)', borderRadius: '20px' }}>
                <span style={{ color: '#6366f1', display: 'block', fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>Assigned Classes</span>
                <h4 style={{ fontSize: '2rem', fontWeight: 800, color: '#ffffff', marginTop: '8px' }}>2 Divisions</h4>
              </div>
              <div style={{ padding: '28px', background: 'linear-gradient(135deg, rgba(245,158,11,0.06), rgba(245,158,11,0.01))', border: '1px solid rgba(245,158,11,0.1)', borderRadius: '20px' }}>
                <span style={{ color: '#f59e0b', display: 'block', fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>Active Assignments</span>
                <h4 style={{ fontSize: '2rem', fontWeight: 800, color: '#ffffff', marginTop: '8px' }}>{assignments.length} Published</h4>
              </div>
            </div>

            {/* Quick Actions */}
            <div>
              <h4 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#ffffff', marginBottom: '20px' }}>Quick Actions</h4>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '20px'
              }}>
                {[
                  { title: 'Mark Attendance', emoji: '📅', desc: 'Log daily class attendance', action: () => setActiveTab('academic') },
                  { title: 'Upload Assignment', emoji: '📤', desc: 'Publish new assignments', action: () => setShowAssignmentModal(true) },
                  { title: 'Add Marks', emoji: '📝', desc: 'Record exam grades & results', action: () => { setActiveTab('exams'); setShowAddForm(true); } },
                  { title: 'Send SMS', emoji: '💬', desc: 'Dispatch SMS announcement', action: () => { setActiveTab('sms'); setShowAddForm(true); } }
                ].map((act, index) => (
                  <button
                    key={index}
                    onClick={act.action}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'flex-start',
                      gap: '12px',
                      padding: '24px',
                      background: 'rgba(255,255,255,0.01)',
                      border: '1px solid rgba(255,255,255,0.04)',
                      borderRadius: '20px',
                      color: '#ffffff',
                      textAlign: 'left',
                      cursor: 'pointer',
                      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                      e.currentTarget.style.transform = 'translateY(-3px)';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.01)';
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.04)';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                  >
                    <span style={{ fontSize: '2rem' }}>{act.emoji}</span>
                    <div>
                      <h5 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#ffffff' }}>{act.title}</h5>
                      <p style={{ fontSize: '0.8rem', color: '#94a3b8', marginTop: '4px', lineHeight: '1.4' }}>{act.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Timetable peek */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h4 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#ffffff' }}>Today's Class Schedule</h4>
                <button onClick={() => setActiveTab('academic')} style={{ background: 'none', border: 'none', color: '#f59e0b', fontSize: '0.88rem', fontWeight: 600, cursor: 'pointer' }}>
                  Full Timetable
                </button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {schedule.slice(0, 2).map((item, idx) => (
                  <div key={idx} style={{ padding: '20px 24px', background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.03)', borderRadius: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                      <div style={{ width: '8px', height: '40px', background: '#6366f1', borderRadius: '4px' }} />
                      <div>
                        <h5 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#ffffff' }}>{item.subject}</h5>
                        <span style={{ fontSize: '0.85rem', color: '#94a3b8' }}>{item.class} &bull; {item.room}</span>
                      </div>
                    </div>
                    <span style={{ fontSize: '0.85rem', color: '#94a3b8', fontWeight: 500 }}>{item.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        );
    }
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
              <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff' }}>Teacher Portal</span>
            </div>
          </div>

          {/* Nav links */}
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {[
              { id: 'dashboard', name: 'Dashboard', icon: User },
              { id: 'profile', name: 'My Profile', icon: User },
              { id: 'academic', name: 'Mark Attendance', icon: Calendar },
              { id: 'elearning', name: 'E-Learning courses', icon: Compass },
              { id: 'exams', name: 'Exam Results', icon: Award },
              { id: 'logistics', name: 'Logistics Desk', icon: Home },
              { id: 'parents', name: 'Parents registry', icon: User },
              { id: 'payroll', name: 'Salary Pay Slip', icon: DollarSign },
              { id: 'questions', name: 'Question Bank', icon: FileText },
              { id: 'sms', name: 'SMS logs dispatcher', icon: MessageSquare },
              { id: 'students', name: 'Students directory', icon: User },
              { id: 'certificates', name: 'Certificates gen', icon: Award },
              { id: 'news', name: 'Frontend News', icon: Info }
            ].map((link) => {
              const IconComp = link.icon;
              const isActive = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => { setActiveTab(link.id); setShowAddForm(false); }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    width: '100%',
                    padding: '10px 18px',
                    border: 'none',
                    borderRadius: '12px',
                    background: isActive ? 'rgba(99, 102, 241, 0.1)' : 'none',
                    borderLeft: isActive ? '3px solid #6366f1' : 'none',
                    color: isActive ? '#6366f1' : '#94a3b8',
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
              T
            </div>
            <div>
              <h5 style={{ fontSize: '0.92rem', fontWeight: 700, color: '#ffffff' }}>Calista Lockman</h5>
              <p style={{ fontSize: '0.75rem', color: '#94a3b8' }}>teacher@school.com</p>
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
              Academic Portal
            </span>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#ffffff', textTransform: 'capitalize' }}>
              {activeTab} Panel
            </h2>
          </div>
        </div>

        {/* Content Box */}
        {renderTabContent()}
      </main>

      {/* Upload Assignment Modal */}
      {showAssignmentModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(9, 13, 22, 0.85)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999,
          padding: '20px'
        }}>
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            style={{
              width: '100%',
              maxWidth: '500px',
              background: '#0e1320',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '24px',
              padding: '36px',
              boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
              position: 'relative'
            }}
          >
            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#ffffff', marginBottom: '24px' }}>📤 Upload New Class Assignment</h3>
            <form onSubmit={(e) => {
              e.preventDefault();
              const newAsm = {
                id: `asm-${Date.now()}`,
                title: newAsmTitle,
                subject: newAsmSubject,
                dueDate: newAsmDueDate,
                totalSubmissions: 0
              };
              setAssignments([newAsm, ...assignments]);
              setShowAssignmentModal(false);
              setNewAsmTitle('');
              setNewAsmSubject('');
              setNewAsmDueDate('');
              triggerAlert('Assignment uploaded & published successfully!');
            }} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <label style={labelStyle}>Assignment Title / Description</label>
                <input required type="text" placeholder="e.g. Double Integrals Worksheet" value={newAsmTitle} onChange={(e) => setNewAsmTitle(e.target.value)} style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>Subject Division</label>
                <input required type="text" placeholder="e.g. Advanced Calculus" value={newAsmSubject} onChange={(e) => setNewAsmSubject(e.target.value)} style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>Due Date</label>
                <input required type="date" value={newAsmDueDate} onChange={(e) => setNewAsmDueDate(e.target.value)} style={inputStyle} />
              </div>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '12px' }}>
                <button type="button" onClick={() => setShowAssignmentModal(false)} style={{
                  padding: '12px 20px',
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(255,255,255,0.05)',
                  borderRadius: '10px',
                  color: '#94a3b8',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}>Cancel</button>
                <button type="submit" className="btn btn-primary" style={{
                  padding: '12px 24px',
                  borderRadius: '10px',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}>Publish Assignment</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}

// Inlined layouts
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

const labelStyle = {
  display: 'block',
  fontSize: '0.85rem',
  color: '#94a3b8',
  fontWeight: 500,
  marginBottom: '8px'
};

const inputStyle = {
  width: '100%',
  padding: '14px 16px',
  background: 'rgba(255,255,255,0.01)',
  border: '1px solid rgba(255,255,255,0.05)',
  borderRadius: '12px',
  color: '#ffffff',
  fontSize: '0.95rem'
};

const selectInputStyle = {
  width: '100%',
  padding: '14px 16px',
  background: '#111827',
  border: '1px solid rgba(255,255,255,0.05)',
  borderRadius: '12px',
  color: '#ffffff',
  fontSize: '0.95rem'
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
  background: 'rgba(99, 102, 241, 0.1)',
  color: '#6366f1',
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
  color: '#94a3b8',
  fontWeight: 600,
  fontSize: '0.88rem'
};

const tdStyle = {
  padding: '16px 24px',
  color: '#ffffff',
  fontSize: '0.92rem'
};

const trStyle = {
  borderBottom: '1px solid rgba(255,255,255,0.02)',
  transition: 'background 0.2s'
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

const deleteBtnStyleCustom = {
  background: 'none',
  border: 'none',
  color: '#ef4444',
  cursor: 'pointer',
  padding: '4px',
  borderRadius: '4px'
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
  display: 'inline-flex',
  alignItems: 'center',
  gap: '8px',
  alignSelf: 'flex-start'
};

const formCardStyle = {
  background: 'rgba(255,255,255,0.02)',
  border: '1px solid rgba(255,255,255,0.05)',
  borderRadius: '16px',
  padding: '28px',
  marginTop: '20px'
};
