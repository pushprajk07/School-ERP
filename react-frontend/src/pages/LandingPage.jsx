import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, Users, Calendar, Star, Phone, Mail, MapPin, 
  ArrowRight, ChevronDown, ChevronUp, Award, Shield, 
  Sparkles, GraduationCap, ChevronLeft
} from 'lucide-react';
import { frontendService } from '../services/api';

export default function LandingPage() {
  const [notices, setNotices] = useState([]);
  const [events, setEvents] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [activeFaq, setActiveFaq] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Fetch data on load
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch Notices
        const noticeRes = await frontendService.getNotices();
        if (noticeRes.success && noticeRes.data?.length > 0) {
          setNotices(noticeRes.data);
        } else {
          setNotices([
            { id: 1, title: '📘 Exam Update: Mid-Term Examinations will begin from 15 June 2026. Students are requested to collect admit cards from the office.' },
            { id: 2, title: '🏆 Sports Week registration is open till June 10. Contact sports coordinator.' }
          ]);
        }

        // Fetch Events
        const eventRes = await frontendService.getEvents();
        if (eventRes.success && eventRes.data?.length > 0) {
          setEvents(eventRes.data);
        } else {
          setEvents([
            {
              id: 1,
              title: 'Annual Sports Day',
              date: '23 May',
              location: 'School Playground',
              description: 'Students will participate in various sports competitions.',
              image: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&q=80&w=800'
            },
            {
              id: 2,
              title: 'Science Fair 2026',
              date: '02 Jun',
              location: 'Main Hall',
              description: 'Students will present innovative science projects.',
              image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800'
            },
            {
              id: 3,
              title: 'Cultural Program',
              date: '12 Jun',
              location: 'Auditorium',
              description: 'Dance, music, and cultural performances by students.',
              image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&q=80&w=800'
            }
          ]);
        }

        // Fetch FAQs
        const faqRes = await frontendService.getFaqs();
        if (faqRes.success && faqRes.data?.length > 0) {
          setFaqs(faqRes.data);
        } else {
          setFaqs([
            {
              id: 1,
              question: 'When does admission start?',
              answer: 'Admissions usually begin in November for the next academic session. Please check the latest notices for exact dates.'
            },
            {
              id: 2,
              question: 'What documents are required for admission?',
              answer: 'Students generally need a Birth Certificate, previous academic records, passport-size photographs, and a parent/guardian ID copy.'
            },
            {
              id: 3,
              question: 'What is the academic program structure?',
              answer: 'The academic program offers interactive live classes, home assignments, exams, and detailed analytics mapping student progress throughout the year.'
            }
          ]);
        }
      } catch (err) {
        console.error('API Fetch failed, using premium fallback mock data');
        // Set fallbacks in case server isn't populated
        setNotices([
          { id: 1, title: '📘 Exam Update: Mid-Term Examinations will begin from 15 June 2026. Students are requested to collect admit cards.' }
        ]);
        setEvents([
          {
            id: 1,
            title: 'Annual Sports Day',
            date: '23 May',
            location: 'School Playground',
            description: 'Students will participate in various sports competitions.',
            image: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&q=80&w=800'
          },
          {
            id: 2,
            title: 'Science Fair 2026',
            date: '02 Jun',
            location: 'Main Hall',
            description: 'Students will present innovative science projects.',
            image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800'
          },
          {
            id: 3,
            title: 'Cultural Program',
            date: '12 Jun',
            location: 'Auditorium',
            description: 'Dance, music, and cultural performances by students.',
            image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&q=80&w=800'
          }
        ]);
        setFaqs([
          {
            id: 1,
            question: 'When does admission start?',
            answer: 'Admissions usually begin in November for the next academic session. Please check the latest notices for exact dates.'
          },
          {
            id: 2,
            question: 'What documents are required for admission?',
            answer: 'Students generally need a Birth Certificate, previous academic records, passport-size photographs, and a parent/guardian ID copy.'
          },
          {
            id: 3,
            question: 'What is the academic program structure?',
            answer: 'The academic program offers interactive live classes, home assignments, exams, and detailed analytics mapping student progress throughout the year.'
          }
        ]);
      }
    };
    fetchData();
  }, []);

  const whyChooseUs = [
    {
      id: 1,
      title: 'Personalized Education',
      description: 'We tailor the learning experience to suit each student\'s strengths and needs.',
      icon: Sparkles,
      color: '#f59e0b',
    },
    {
      id: 2,
      title: 'Experienced Faculty',
      description: 'Our team of highly qualified teachers is dedicated to nurturing your child\'s potential.',
      icon: GraduationCap,
      color: '#6366f1',
    },
    {
      id: 3,
      title: 'Modern Facilities',
      description: 'From smart classrooms to recreational areas, we offer the best resources for students.',
      icon: Shield,
      color: '#ec4899',
    },
    {
      id: 4,
      title: 'Holistic Development',
      description: 'Beyond academics, we focus on sports, arts, and personal growth to prepare for the future.',
      icon: Award,
      color: '#10b981',
    }
  ];

  const faculty = [
    { name: 'Calista Lockman', role: 'Mathematics Lead', phone: '+1.417.623.4927', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400' },
    { name: 'Dr. Dana Ruecker MD', role: 'Science Dean', phone: '+1-605-317-7488', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400' },
    { name: 'Joan Turner', role: 'Arts Coordinator', phone: '323-890-2913', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400' },
    { name: 'Elmer Bechtelar Jr.', role: 'History Instructor', phone: '551-926-8694', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400' }
  ];

  const testimonials = [
    { quote: 'Our institute focuses on quality education and student development.', name: 'Dr. Arthur Pendelton', title: 'Principal', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150' },
    { quote: 'We maintain discipline and academic excellence for all students.', name: 'Victoria Thorne', title: 'Vice Principal', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150' },
    { quote: 'My child has improved a lot after joining this institute.', name: 'R. K. Malhotra', title: 'Student Parent', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150' }
  ];

  return (
    <div style={{ background: '#090d16', color: '#f8fafc', minHeight: '100vh', position: 'relative', overflowX: 'hidden' }}>
      
      {/* Decorative Blur Backgrounds */}
      <div style={{
        position: 'absolute', top: '-10%', left: '-5%', width: '40vw', height: '40vw',
        background: 'radial-gradient(circle, rgba(245,158,11,0.12) 0%, transparent 70%)',
        zIndex: 0, pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute', top: '35%', right: '-10%', width: '50vw', height: '50vw',
        background: 'radial-gradient(circle, rgba(236,72,153,0.1) 0%, transparent 70%)',
        zIndex: 0, pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute', bottom: '10%', left: '5%', width: '45vw', height: '45vw',
        background: 'radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)',
        zIndex: 0, pointerEvents: 'none'
      }} />

      {/* 1. Notice Board Marquee */}
      <div style={{
        background: 'linear-gradient(90deg, #f59e0b, #ec4899)',
        color: '#ffffff',
        overflow: 'hidden',
        position: 'relative',
        zIndex: 50,
        boxShadow: '0 4px 15px rgba(0,0,0,0.15)'
      }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', padding: '0 16px' }}>
          <div style={{
            background: 'rgba(0, 0, 0, 0.25)',
            padding: '10px 24px',
            fontWeight: 'bold',
            fontSize: '0.9rem',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            whiteSpace: 'nowrap',
            borderRight: '1px solid rgba(255,255,255,0.15)'
          }}>
            Latest Notice
          </div>
          <div style={{ flex: 1, overflow: 'hidden', whiteSpace: 'nowrap', position: 'relative', height: '40px' }}>
            <div style={{
              display: 'inline-block',
              paddingLeft: '100%',
              animation: 'marquee 30s linear infinite',
              lineHeight: '40px',
              fontSize: '0.92rem',
              fontWeight: 500
            }}>
              {notices.map((n, idx) => (
                <span key={n.id || idx} style={{ marginRight: '64px' }}>{n.title}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 2. Navigation Header */}
      <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: 'rgba(9, 13, 22, 0.85)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        transition: 'all 0.3s ease'
      }}>
        <div className="container" style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          height: '80px'
        }}>
          {/* Logo Brand */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              background: 'linear-gradient(135deg, #f59e0b, #ec4899)',
              width: '44px',
              height: '44px',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 16px rgba(245,158,11,0.2)'
            }}>
              <GraduationCap size={24} color="#fff" />
            </div>
            <div>
              <span style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '0.5px', background: 'linear-gradient(to right, #ffffff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Fuedevs
              </span>
              <span style={{ fontSize: '0.75rem', display: 'block', color: '#f59e0b', fontWeight: 600, letterSpacing: '2px', textTransform: 'uppercase', marginTop: '-3px' }}>
                ERP Portal
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: '36px' }} className="hidden-mobile">
            <a href="#home" style={{ fontSize: '0.95rem', fontWeight: 500, color: '#f8fafc', transition: 'color 0.2s' }} className="nav-hover-link">Home</a>
            <a href="#about" style={{ fontSize: '0.95rem', fontWeight: 500, color: '#94a3b8', transition: 'color 0.2s' }} className="nav-hover-link">About</a>
            <a href="#teachers" style={{ fontSize: '0.95rem', fontWeight: 500, color: '#94a3b8', transition: 'color 0.2s' }} className="nav-hover-link">Faculty</a>
            <a href="#events" style={{ fontSize: '0.95rem', fontWeight: 500, color: '#94a3b8', transition: 'color 0.2s' }} className="nav-hover-link">Events</a>
            <a href="#faq" style={{ fontSize: '0.95rem', fontWeight: 500, color: '#94a3b8', transition: 'color 0.2s' }} className="nav-hover-link">FAQ</a>
            <Link to="/login" className="btn btn-primary" style={{ padding: '10px 24px', fontSize: '0.9rem' }}>
              Sign In
            </Link>
          </nav>
        </div>
      </header>

      {/* 3. Hero Section */}
      <section id="home" style={{ position: 'relative', padding: '120px 0 100px 0', zIndex: 10 }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '64px', alignItems: 'center' }}>
          
          {/* Left Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 16px',
              background: 'rgba(245, 158, 11, 0.1)',
              borderRadius: '999px',
              border: '1px solid rgba(245, 158, 11, 0.2)',
              color: '#f59e0b',
              fontSize: '0.85rem',
              fontWeight: 600,
              marginBottom: '24px'
            }}>
              <Sparkles size={14} /> Global Academic Excellence SaaS
            </div>
            <h1 style={{
              fontSize: '3.75rem',
              fontWeight: 900,
              lineHeight: 1.15,
              marginBottom: '24px',
              color: '#ffffff'
            }}>
              Excellence in Education, <br />
              <span className="gradient-text">Brighter Futures</span> Ahead!
            </h1>
            <p style={{
              color: '#94a3b8',
              fontSize: '1.1rem',
              marginBottom: '40px',
              maxWidth: '520px',
              lineHeight: 1.75
            }}>
              Welcome to Fuedevs School. We integrate modern e-learning tools, digital portal features, and robust class academic administration in one intuitive interface.
            </p>
            <div style={{ display: 'flex', gap: '20px' }}>
              <Link to="/login" className="btn btn-primary">
                Explore Portals <ArrowRight size={18} style={{ marginLeft: '8px' }} />
              </Link>
              <a href="#about" className="btn btn-secondary">
                Learn More
              </a>
            </div>
          </motion.div>

          {/* Right Image Layout */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ position: 'relative' }}
          >
            {/* Background glowing shape */}
            <div style={{
              position: 'absolute', top: '10%', right: '10%', width: '80%', height: '80%',
              background: 'linear-gradient(135deg, #f59e0b, #ec4899)',
              borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
              filter: 'blur(60px)', opacity: 0.25, zIndex: -1
            }} />
            
            {/* Top Quality Image */}
            <div style={{
              borderRadius: '32px',
              border: '1px solid rgba(255,255,255,0.08)',
              overflow: 'hidden',
              boxShadow: '0 25px 50px rgba(0,0,0,0.5)',
              transform: 'perspective(1000px) rotateY(-5deg) rotateX(5deg)'
            }}>
              <img 
                src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800" 
                alt="Students studying"
                style={{ width: '100%', height: '480px', objectFit: 'cover', display: 'block' }}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. Why Choose Us Section */}
      <section style={{ padding: '100px 0', position: 'relative', zIndex: 10 }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#ffffff' }}>
              Why Choose <span className="gradient-text">Fuedevs</span>
            </h2>
            <p style={{ color: '#94a3b8', marginTop: '12px', fontSize: '1.05rem' }}>
              We provide a complete educational system tailored to modern students.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '32px'
          }}>
            {whyChooseUs.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <motion.div
                  key={item.id}
                  className="card-3d-wrapper"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  <div className="glass-card card-3d" style={{
                    padding: '40px 32px',
                    height: '100%',
                    background: 'rgba(255, 255, 255, 0.02)',
                    borderColor: 'rgba(255,255,255,0.05)',
                    textAlign: 'center'
                  }}>
                    <div style={{
                      width: '72px',
                      height: '72px',
                      borderRadius: '24px',
                      background: `rgba(255, 255, 255, 0.04)`,
                      border: `1px solid rgba(255, 255, 255, 0.08)`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 28px auto',
                      color: item.color
                    }} className="card-3d-depth">
                      <IconComp size={32} />
                    </div>
                    <h3 style={{ fontSize: '1.35rem', fontWeight: 700, color: '#ffffff', marginBottom: '16px' }}>
                      {item.title}
                    </h3>
                    <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.6 }}>
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. About Us & Stats Section */}
      <section id="about" style={{ padding: '100px 0', background: 'rgba(255, 255, 255, 0.01)', position: 'relative', zIndex: 10 }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span style={{ color: '#f59e0b', fontSize: '0.9rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '2px' }}>
              About Fuedevs
            </span>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#ffffff', marginTop: '12px', marginBottom: '24px' }}>
              A Nurturing Environment <br />For Success
            </h2>
            <p style={{ color: '#94a3b8', lineHeight: 1.8, marginBottom: '32px' }}>
              Fuedevs School empowers students to build capabilities, acquire skills, and construct deep knowledge bases. Our innovative virtual learning interfaces and experienced faculty bridge the gap between education and practical success.
            </p>
            
            {/* Stats list */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
              <div style={{ padding: '20px', background: 'rgba(255,255,255,0.02)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
                <h4 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#f59e0b' }}>15+</h4>
                <p style={{ color: '#94a3b8', fontSize: '0.9rem', fontWeight: 500 }}>Active Courses</p>
              </div>
              <div style={{ padding: '20px', background: 'rgba(255,255,255,0.02)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
                <h4 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#ec4899' }}>98%</h4>
                <p style={{ color: '#94a3b8', fontSize: '0.9rem', fontWeight: 500 }}>Passing Ratio</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div style={{
              borderRadius: '24px',
              border: '1px solid rgba(255,255,255,0.08)',
              overflow: 'hidden',
              boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
            }}>
              <img 
                src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=800" 
                alt="School building"
                style={{ width: '100%', height: '400px', objectFit: 'cover', display: 'block' }}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 6. Faculty Section */}
      <section id="teachers" style={{ padding: '100px 0', zIndex: 10, position: 'relative' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <span style={{ color: '#f59e0b', fontSize: '0.9rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '2px' }}>
              Educators
            </span>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#ffffff', marginTop: '12px' }}>
              Meet Our Professional Teachers
            </h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '32px'
          }}>
            {faculty.map((teacher, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                style={{
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(255,255,255,0.05)',
                  borderRadius: '24px',
                  overflow: 'hidden',
                  textAlign: 'center',
                  transition: 'all 0.3s'
                }}
                className="hover-scale"
              >
                <div style={{ height: '280px', overflow: 'hidden' }}>
                  <img 
                    src={teacher.img} 
                    alt={teacher.name} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div style={{ padding: '24px' }}>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#ffffff', marginBottom: '6px' }}>{teacher.name}</h3>
                  <p style={{ color: '#f59e0b', fontSize: '0.88rem', fontWeight: 600, marginBottom: '16px' }}>{teacher.role}</p>
                  <div style={{ display: 'flex', alignItems: 'center', justifySelf: 'center', gap: '8px', color: '#94a3b8', fontSize: '0.85rem' }}>
                    <Phone size={14} /> {teacher.phone}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Events Section */}
      <section id="events" style={{ padding: '100px 0', background: 'rgba(255,255,255,0.01)', zIndex: 10, position: 'relative' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <span style={{ color: '#f59e0b', fontSize: '0.9rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '2px' }}>
              Campus Life
            </span>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#ffffff', marginTop: '12px' }}>
              Upcoming Events & Activities
            </h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '40px'
          }}>
            {events.map((event, idx) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                style={{
                  background: 'rgba(9, 13, 22, 0.6)',
                  border: '1px solid rgba(255,255,255,0.05)',
                  borderRadius: '24px',
                  overflow: 'hidden',
                  boxShadow: '0 15px 30px rgba(0,0,0,0.2)'
                }}
              >
                <div style={{ height: '220px', overflow: 'hidden', position: 'relative' }}>
                  <img src={event.image} alt={event.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{
                    position: 'absolute', top: '16px', left: '16px',
                    background: '#ffffff', color: '#090d16',
                    padding: '10px 16px', borderRadius: '14px',
                    textAlign: 'center', boxShadow: '0 10px 20px rgba(0,0,0,0.3)'
                  }}>
                    <span style={{ display: 'block', fontSize: '1.25rem', fontWeight: 800 }}>{event.date.split(' ')[0]}</span>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase' }}>{event.date.split(' ')[1]}</span>
                  </div>
                </div>
                <div style={{ padding: '28px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#94a3b8', fontSize: '0.85rem', marginBottom: '12px' }}>
                    <MapPin size={14} color="#f59e0b" /> {event.location}
                  </div>
                  <h3 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#ffffff', marginBottom: '12px' }}>{event.title}</h3>
                  <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '24px' }}>{event.description}</p>
                  <a href="#admission" style={{ color: '#f59e0b', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    Read Details <ArrowRight size={16} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Testimonials Section */}
      <section style={{ padding: '100px 0', zIndex: 10, position: 'relative' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <span style={{ color: '#f59e0b', fontSize: '0.9rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '2px' }}>
              Feedback
            </span>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#ffffff', marginTop: '12px' }}>
              Trusted by the Community
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
            {testimonials.map((t, idx) => (
              <motion.div
                key={idx}
                className="glass-card"
                style={{
                  padding: '40px 32px',
                  background: 'rgba(255,255,255,0.02)',
                  borderColor: 'rgba(255,255,255,0.05)',
                  borderRadius: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <div>
                  <div style={{ color: '#f59e0b', fontSize: '2.5rem', marginBottom: '16px' }}>“</div>
                  <p style={{ color: '#94a3b8', fontSize: '1.05rem', fontStyle: 'italic', lineHeight: 1.7, marginBottom: '24px' }}>
                    {t.quote}
                  </p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <img src={t.img} alt={t.name} style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover' }} />
                  <div>
                    <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#ffffff' }}>{t.name}</h4>
                    <p style={{ color: '#94a3b8', fontSize: '0.85rem' }}>{t.title}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ Section */}
      <section id="faq" style={{ padding: '100px 0', background: 'rgba(255,255,255,0.01)', zIndex: 10, position: 'relative' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#ffffff' }}>
              Frequently Asked Questions
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div 
                  key={faq.id} 
                  style={{
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid rgba(255,255,255,0.05)',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    transition: 'all 0.3s'
                  }}
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    style={{
                      width: '100%',
                      padding: '24px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      background: 'none',
                      border: 'none',
                      color: '#ffffff',
                      fontSize: '1.05rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                  >
                    <span>{faq.question}</span>
                    {isOpen ? <ChevronUp size={20} color="#f59e0b" /> : <ChevronDown size={20} color="#94a3b8" />}
                  </button>
                  
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div style={{
                          padding: '0 24px 24px 24px',
                          color: '#94a3b8',
                          lineHeight: 1.7,
                          fontSize: '0.95rem',
                          borderTop: '1px solid rgba(255,255,255,0.02)'
                        }}>
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. Footer */}
      <footer style={{
        background: '#04070c',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        padding: '80px 0 40px 0',
        position: 'relative',
        zIndex: 10
      }}>
        <div className="container" style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr 1.5fr',
          gap: '48px',
          marginBottom: '60px'
        }}>
          {/* Col 1 */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
              <div style={{
                background: 'linear-gradient(135deg, #f59e0b, #ec4899)',
                width: '36px',
                height: '36px',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <GraduationCap size={20} color="#fff" />
              </div>
              <span style={{ fontSize: '1.2rem', fontWeight: 800, color: '#ffffff' }}>Fuedevs School</span>
            </div>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '24px', maxWidth: '280px' }}>
              Modern SaaS-based institute management system for schools, colleges, and training centers.
            </p>
          </div>

          {/* Col 2 */}
          <div>
            <h4 style={{ color: '#ffffff', fontSize: '1rem', fontWeight: 700, marginBottom: '24px' }}>Quick Links</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.9rem', color: '#94a3b8' }}>
              <li><a href="#home" style={{ transition: 'color 0.2s' }} className="nav-hover-link">Home</a></li>
              <li><a href="#about" style={{ transition: 'color 0.2s' }} className="nav-hover-link">About Us</a></li>
              <li><a href="#teachers" style={{ transition: 'color 0.2s' }} className="nav-hover-link">Faculty</a></li>
              <li><a href="#events" style={{ transition: 'color 0.2s' }} className="nav-hover-link">Events</a></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h4 style={{ color: '#ffffff', fontSize: '1rem', fontWeight: 700, marginBottom: '24px' }}>Legal</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.9rem', color: '#94a3b8' }}>
              <li><a href="#privacy" style={{ transition: 'color 0.2s' }} className="nav-hover-link">Privacy Policy</a></li>
              <li><a href="#terms" style={{ transition: 'color 0.2s' }} className="nav-hover-link">Terms & Conditions</a></li>
              <li><a href="#refund" style={{ transition: 'color 0.2s' }} className="nav-hover-link">Refund Policy</a></li>
            </ul>
          </div>

          {/* Col 4 */}
          <div>
            <h4 style={{ color: '#ffffff', fontSize: '1rem', fontWeight: 700, marginBottom: '24px' }}>Contact Info</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '0.9rem', color: '#94a3b8' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Phone size={16} color="#f59e0b" /> +123 456 7890
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Mail size={16} color="#f59e0b" /> support@fuedevs.com
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <MapPin size={16} color="#f59e0b" style={{ marginTop: '3px' }} /> 2/A New York, USA
              </li>
            </ul>
          </div>
        </div>

        <div className="container" style={{
          borderTop: '1px solid rgba(255,255,255,0.05)',
          paddingTop: '30px',
          textAlign: 'center',
          color: '#475569',
          fontSize: '0.85rem'
        }}>
          &copy; {new Date().getFullYear()} Fuedevs LTD. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
}
