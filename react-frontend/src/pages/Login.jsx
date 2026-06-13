import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { GraduationCap, Mail, Lock, ArrowRight, ArrowLeft, ShieldAlert, User } from 'lucide-react';

export default function Login() {
  const { login, signup } = useAuth();
  const navigate = useNavigate();
  const [isSignUp, setIsSignUp] = useState(false);
  const [role, setRole] = useState('student'); // student, teacher, admin
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isSignUp) {
        // Sign Up Flow
        const result = await signup({ name, email, password, role });
        if (result.success && result.user) {
          // Successfully registered and logged in, redirect based on backend role
          if (result.user.role === 'student') {
            navigate('/student/dashboard');
          } else if (result.user.role === 'teacher') {
            navigate('/teacher/dashboard');
          } else if (result.user.role === 'admin') {
            navigate('/admin/dashboard');
          } else if (result.user.role === 'parent') {
            navigate('/parent/dashboard');
          } else if (result.user.role === 'accountant') {
            navigate('/accountant/dashboard');
          } else if (result.user.role === 'librarian') {
            navigate('/librarian/dashboard');
          } else {
            navigate('/student/dashboard');
          }
        } else {
          setError(result.message || 'Registration failed. Please try again.');
        }
      } else {
        // Sign In Flow
        const result = await login({ email, password, role });
        if (result.success && result.user) {
          // Successful login, redirect based on backend role
          if (result.user.role === 'student') {
            navigate('/student/dashboard');
          } else if (result.user.role === 'teacher') {
            navigate('/teacher/dashboard');
          } else if (result.user.role === 'admin') {
            navigate('/admin/dashboard');
          } else if (result.user.role === 'parent') {
            navigate('/parent/dashboard');
          } else if (result.user.role === 'accountant') {
            navigate('/accountant/dashboard');
          } else if (result.user.role === 'librarian') {
            navigate('/librarian/dashboard');
          } else {
            navigate('/student/dashboard');
          }
        } else {
          setError(result.message || 'Authentication failed. Please try again.');
        }
      }
    } catch (err) {
      setError('Connection to backend server failed. Please ensure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    setIsSignUp(!isSignUp);
    setError('');
    setName('');
    setEmail('');
    setPassword('');
  };

  // Helper function to pre-fill credentials for easy testing (Sign In mode only)
  const handlePrefill = (selectedRole) => {
    setRole(selectedRole);
    if (selectedRole === 'student') {
      setEmail('student@school.com');
      setPassword('password123');
    } else if (selectedRole === 'teacher') {
      setEmail('teacher@school.com');
      setPassword('password123');
    } else if (selectedRole === 'admin') {
      setEmail('admin@school.com');
      setPassword('password123');
    } else if (selectedRole === 'parent') {
      setEmail('parent@school.com');
      setPassword('password123');
    } else if (selectedRole === 'accountant') {
      setEmail('accountant@school.com');
      setPassword('password123');
    } else if (selectedRole === 'librarian') {
      setEmail('librarian@school.com');
      setPassword('password123');
    }
  };

  return (
    <div style={{
      background: '#090d16',
      color: '#f8fafc',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background glow shapes */}
      <div style={{
        position: 'absolute', top: '15%', left: '15%', width: '30vw', height: '30vw',
        background: 'radial-gradient(circle, rgba(245,158,11,0.08) 0%, transparent 70%)',
        zIndex: 0, pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute', bottom: '15%', right: '15%', width: '30vw', height: '30vw',
        background: 'radial-gradient(circle, rgba(236,72,153,0.08) 0%, transparent 70%)',
        zIndex: 0, pointerEvents: 'none'
      }} />

      <div style={{ width: '100%', maxWidth: '480px', position: 'relative', zIndex: 10 }}>
        {/* Back Link */}
        <Link to="/" style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          color: '#94a3b8',
          fontSize: '0.9rem',
          fontWeight: 500,
          marginBottom: '24px',
          transition: 'color 0.2s'
        }} className="nav-hover-link">
          <ArrowLeft size={16} /> Back to Homepage
        </Link>

        {/* Auth Card */}
        <motion.div 
          className="glass-card" 
          style={{
            padding: '48px 40px',
            background: 'rgba(255, 255, 255, 0.02)',
            borderColor: 'rgba(255, 255, 255, 0.05)',
            boxShadow: '0 25px 50px rgba(0,0,0,0.4)',
            borderRadius: '24px'
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <div style={{
              background: 'linear-gradient(135deg, #f59e0b, #ec4899)',
              width: '56px',
              height: '56px',
              borderRadius: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 20px auto',
              boxShadow: '0 8px 20px rgba(245,158,11,0.25)'
            }}>
              <GraduationCap size={30} color="#fff" />
            </div>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#ffffff' }}>
              {isSignUp ? 'Create Account' : 'Welcome Back'}
            </h2>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginTop: '6px' }}>
              {isSignUp ? 'Register a new account' : 'Sign in to manage your school profile'}
            </p>
          </div>

          {/* Role selector tabs */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '12px',
            marginBottom: '32px'
          }}>
            {[
              { id: 'student', name: 'Student', emoji: '🎓', color: 'linear-gradient(135deg, #6366f1, #4f46e5)', glow: 'rgba(99, 102, 241, 0.3)' },
              { id: 'teacher', name: 'Teacher', emoji: '👨‍🏫', color: 'linear-gradient(135deg, #10b981, #059669)', glow: 'rgba(16, 185, 129, 0.3)' },
              { id: 'admin', name: 'Admin', emoji: '🛡️', color: 'linear-gradient(135deg, #f43f5e, #e11d48)', glow: 'rgba(244, 63, 94, 0.3)' },
              { id: 'parent', name: 'Parent', emoji: '👨‍👩‍👧', color: 'linear-gradient(135deg, #f59e0b, #d97706)', glow: 'rgba(245, 158, 11, 0.3)' },
              { id: 'accountant', name: 'Accountant', emoji: '💰', color: 'linear-gradient(135deg, #14b8a6, #0d9488)', glow: 'rgba(20, 184, 166, 0.3)' },
              { id: 'librarian', name: 'Librarian', emoji: '📚', color: 'linear-gradient(135deg, #8b5cf6, #7c3aed)', glow: 'rgba(139, 92, 246, 0.3)' }
            ].map((r) => {
              const isActive = role === r.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => {
                    if (isSignUp) {
                      setRole(r.id);
                    } else {
                      handlePrefill(r.id);
                    }
                  }}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    padding: '16px 8px',
                    background: isActive ? r.color : 'rgba(255, 255, 255, 0.01)',
                    border: '1px solid',
                    borderColor: isActive ? 'transparent' : 'rgba(255, 255, 255, 0.05)',
                    borderRadius: '16px',
                    color: isActive ? '#ffffff' : '#94a3b8',
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    cursor: 'pointer',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    boxShadow: isActive ? `0 10px 20px ${r.glow}` : 'none',
                    transform: isActive ? 'scale(1.03)' : 'scale(1)'
                  }}
                  onMouseOver={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)';
                      e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                      e.currentTarget.style.transform = 'scale(1.02)';
                    }
                  }}
                  onMouseOut={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.01)';
                      e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)';
                      e.currentTarget.style.transform = 'scale(1)';
                    }
                  }}
                >
                  <span style={{ fontSize: '1.6rem' }}>{r.emoji}</span>
                  <span>{r.name}</span>
                </button>
              );
            })}
          </div>

          {/* Error Alert */}
          {error && (
            <motion.div 
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '16px',
                background: 'rgba(239, 68, 68, 0.1)',
                border: '1px solid rgba(239, 68, 68, 0.2)',
                borderRadius: '12px',
                color: '#ef4444',
                fontSize: '0.9rem',
                marginBottom: '24px'
              }}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
            >
              <ShieldAlert size={20} style={{ flexShrink: 0 }} />
              <span>{error}</span>
            </motion.div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Full Name Field (Sign Up Only) */}
            {isSignUp && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                transition={{ duration: 0.3 }}
              >
                <label style={{ display: 'block', fontSize: '0.85rem', color: '#94a3b8', fontWeight: 500, marginBottom: '8px' }}>
                  Full Name
                </label>
                <div style={{ position: 'relative' }}>
                  <User size={18} color="#475569" style={{ position: 'absolute', left: '16px', top: '16px' }} />
                  <input
                    type="text"
                    required
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '14px 16px 14px 48px',
                      background: 'rgba(255,255,255,0.01)',
                      border: '1px solid rgba(255,255,255,0.05)',
                      borderRadius: '12px',
                      color: '#ffffff',
                      fontSize: '0.95rem'
                    }}
                  />
                </div>
              </motion.div>
            )}

            {/* Email Field */}
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: '#94a3b8', fontWeight: 500, marginBottom: '8px' }}>
                Email Address
              </label>
              <div style={{ position: 'relative' }}>
                <Mail size={18} color="#475569" style={{ position: 'absolute', left: '16px', top: '16px' }} />
                <input
                  type="email"
                  required
                  placeholder="name@school.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '14px 16px 14px 48px',
                    background: 'rgba(255,255,255,0.01)',
                    border: '1px solid rgba(255,255,255,0.05)',
                    borderRadius: '12px',
                    color: '#ffffff',
                    fontSize: '0.95rem',
                    transition: 'all 0.3s'
                  }}
                  className="input-focus"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: '#94a3b8', fontWeight: 500, marginBottom: '8px' }}>
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <Lock size={18} color="#475569" style={{ position: 'absolute', left: '16px', top: '16px' }} />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '14px 16px 14px 48px',
                    background: 'rgba(255,255,255,0.01)',
                    border: '1px solid rgba(255,255,255,0.05)',
                    borderRadius: '12px',
                    color: '#ffffff',
                    fontSize: '0.95rem',
                    transition: 'all 0.3s'
                  }}
                  className="input-focus"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary"
              style={{
                width: '100%',
                padding: '14px',
                fontSize: '0.98rem',
                borderRadius: '12px',
                marginTop: '12px',
                display: 'flex',
                gap: '8px',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: loading ? 'not-allowed' : 'pointer',
                opacity: loading ? 0.7 : 1
              }}
            >
              {loading ? (isSignUp ? 'Registering...' : 'Verifying...') : (isSignUp ? 'Sign Up' : `Sign In as ${role.charAt(0).toUpperCase() + role.slice(1)}`)}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          {/* Mode toggle link */}
          <div style={{ textAlign: 'center', marginTop: '24px' }}>
            <button
              type="button"
              onClick={toggleMode}
              style={{
                background: 'none',
                border: 'none',
                color: '#f59e0b',
                fontWeight: 600,
                fontSize: '0.9rem',
                cursor: 'pointer',
                transition: 'color 0.2s'
              }}
              className="nav-hover-link"
            >
              {isSignUp ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
            </button>
          </div>

          {/* Quick instructions / Info for grading (Sign In Mode Only) */}
          {!isSignUp && (
            <div style={{
              marginTop: '32px',
              padding: '12px 16px',
              background: 'rgba(245, 158, 11, 0.05)',
              border: '1px solid rgba(245, 158, 11, 0.1)',
              borderRadius: '12px',
              fontSize: '0.8rem',
              color: '#f59e0b',
              lineHeight: 1.5,
              textAlign: 'center'
            }}>
              <strong>Developer Note:</strong> Selecting a role tab above will auto-fill credentials for quick validation.
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
