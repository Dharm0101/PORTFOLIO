import React, { useState, useEffect } from 'react';
import { portfolioData } from '../data/portfolioData';
import { X, Download, ExternalLink, FileText, Eye, Mail, Globe, MapPin, Linkedin } from 'lucide-react';

export const ResumeModal = ({ isOpen, onClose }) => {
  const { personal } = portfolioData;
  const [viewMode, setViewMode] = useState('pdf'); // 'pdf' | 'html'
  const pdfUrl = '/resume.pdf';
  const downloadFileName = 'Mendpara_Dharm_Resume.pdf';

  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = 'auto';
      document.body.classList.remove('resume-open');
      return;
    }
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    document.body.classList.add('resume-open');
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
      document.body.classList.remove('resume-open');
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="resume-backdrop"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 120,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        background: 'rgba(5, 8, 14, 0.88)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
      }}
      onClick={onClose}
    >
      <div
        className="glass-panel resume-container"
        style={{
          maxWidth: '960px',
          width: '100%',
          maxHeight: '94vh',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          padding: '24px 28px',
          borderRadius: '20px',
          background: 'var(--bg-secondary)',
          color: 'var(--text-primary)',
          boxShadow: '0 25px 60px rgba(0,0,0,0.75), 0 0 40px rgba(6, 182, 212, 0.15)',
          overflow: 'hidden',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header & Actions Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '14px',
            marginBottom: '18px',
            paddingBottom: '16px',
            borderBottom: '1px solid var(--border-glass)',
          }}
          className="no-print"
        >
          {/* Left Title / Badge */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                background: 'var(--accent-gradient)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
              }}
            >
              <FileText size={20} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 700, margin: 0 }}>
                {personal.name} — Resume
              </h2>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Official Resume PDF Document
              </span>
            </div>
          </div>

          {/* View Mode Switcher + Action Buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            {/* View Mode Switcher */}
            <div
              style={{
                display: 'flex',
                background: 'rgba(255, 255, 255, 0.05)',
                padding: '4px',
                borderRadius: '10px',
                border: '1px solid var(--border-glass)',
              }}
            >
              <button
                onClick={() => setViewMode('pdf')}
                style={{
                  padding: '6px 14px',
                  fontSize: '0.82rem',
                  borderRadius: '7px',
                  background: viewMode === 'pdf' ? 'var(--accent-primary)' : 'transparent',
                  color: viewMode === 'pdf' ? '#fff' : 'var(--text-muted)',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  transition: 'all 0.2s ease',
                  fontWeight: viewMode === 'pdf' ? 600 : 400,
                }}
              >
                <Eye size={14} />
                <span>PDF Viewer</span>
              </button>
              <button
                onClick={() => setViewMode('html')}
                style={{
                  padding: '6px 14px',
                  fontSize: '0.82rem',
                  borderRadius: '7px',
                  background: viewMode === 'html' ? 'var(--accent-primary)' : 'transparent',
                  color: viewMode === 'html' ? '#fff' : 'var(--text-muted)',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  transition: 'all 0.2s ease',
                  fontWeight: viewMode === 'html' ? 600 : 400,
                }}
              >
                <FileText size={14} />
                <span>Interactive View</span>
              </button>
            </div>

            {/* Direct Download PDF Button */}
            <a
              href={pdfUrl}
              download={downloadFileName}
              className="btn btn-primary btn-sm"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                textDecoration: 'none',
                background: 'var(--accent-gradient)',
                fontWeight: 600,
                boxShadow: '0 4px 14px rgba(6, 182, 212, 0.4)',
              }}
            >
              <Download size={16} />
              <span>Download PDF</span>
            </a>

            {/* Open in New Tab Button */}
            <a
              href={pdfUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline btn-sm"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                textDecoration: 'none',
              }}
              title="Open PDF in new browser tab"
            >
              <ExternalLink size={15} />
              <span className="hide-mobile">Open PDF</span>
            </a>

            {/* Close Button */}
            <button
              onClick={onClose}
              aria-label="Close resume"
              style={{
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid var(--border-glass)',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-primary)',
                cursor: 'pointer',
                marginLeft: '4px',
              }}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div style={{ flex: 1, overflowY: 'auto', minHeight: 0, paddingRight: '4px' }}>
          {viewMode === 'pdf' ? (
            /* Embedded PDF Viewer */
            <div
              style={{
                width: '100%',
                height: 'calc(94vh - 160px)',
                minHeight: '520px',
                borderRadius: '12px',
                overflow: 'hidden',
                background: '#1e293b',
                display: 'flex',
                flexDirection: 'column',
                border: '1px solid var(--border-glass)',
              }}
            >
              <iframe
                src={`${pdfUrl}#view=FitH`}
                title="Mendpara Dharm Resume PDF"
                width="100%"
                height="100%"
                style={{
                  border: 'none',
                  flex: 1,
                  background: '#ffffff',
                }}
              />
              <div
                style={{
                  padding: '12px 18px',
                  background: 'var(--bg-tertiary)',
                  borderTop: '1px solid var(--border-glass)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '10px',
                  fontSize: '0.85rem',
                  color: 'var(--text-muted)',
                }}
              >
                <span>📄 Viewing Mendpara Dharm - Resume.pdf</span>
                <div style={{ display: 'flex', gap: '14px' }}>
                  <a
                    href={pdfUrl}
                    download={downloadFileName}
                    style={{
                      color: 'var(--accent-cyan)',
                      textDecoration: 'none',
                      fontWeight: 600,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '5px',
                    }}
                  >
                    <Download size={14} /> Download File
                  </a>
                  <a
                    href={pdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      color: 'var(--text-muted)',
                      textDecoration: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '5px',
                    }}
                  >
                    <ExternalLink size={14} /> Open Full Screen
                  </a>
                </div>
              </div>
            </div>
          ) : (
            /* Interactive HTML Resume Document */
            <div className="resume-sheet" style={{ padding: '10px 10px' }}>
              {/* Header */}
              <div className="resume-header" style={{ marginBottom: '28px', borderBottom: '2px solid var(--border-glass)', paddingBottom: '20px' }}>
                <h1 style={{ fontSize: '2.2rem', marginBottom: '6px' }}>{personal.name}</h1>
                <p className="resume-header-title" style={{ fontSize: '1.15rem', color: 'var(--accent-cyan)', fontWeight: 600, marginBottom: '12px' }}>
                  BE IN AIML STUDENT | FULL-STACK & SOFTWARE ENGINEER
                </p>
                <div
                  className="resume-header-contacts"
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '18px',
                    fontSize: '0.86rem',
                    color: 'var(--text-muted)',
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <MapPin size={14} /> {personal.location}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Mail size={14} /> {personal.email}
                  </span>
                  <a
                    href={personal.github}
                    target="_blank"
                    rel="noreferrer"
                    style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--accent-cyan)', textDecoration: 'none' }}
                  >
                    <Globe size={14} /> github.com/Dharm0101
                  </a>
                  <a
                    href={personal.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--accent-cyan)', textDecoration: 'none' }}
                  >
                    <Linkedin size={14} /> linkedin.com/in/dharm-mendpara
                  </a>
                </div>
              </div>

              {/* Professional Summary */}
              <div className="resume-section" style={{ marginBottom: '28px' }}>
                <h3 className="resume-section-title" style={{ fontSize: '1.05rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--accent-primary)', marginBottom: '10px' }}>
                  Professional Summary
                </h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '0.94rem' }}>
                  Engineering undergraduate specializing in Artificial Intelligence & Machine Learning (BE AIML) at LJ University. Skilled in full-stack web development and database engineering using React.js, Node.js, Express.js, PostgreSQL (JSONB), and Python. Seeking a Software Engineering Internship to build scalable web platforms and AI applications.
                </p>
              </div>

              {/* Education */}
              <div className="resume-section" style={{ marginBottom: '28px' }}>
                <h3 className="resume-section-title" style={{ fontSize: '1.05rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--accent-primary)', marginBottom: '14px' }}>
                  Education
                </h3>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '4px' }}>
                    <strong style={{ fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                      LJ University — B.E. in Artificial Intelligence & Machine Learning (AIML)
                    </strong>
                    <span style={{ fontSize: '0.82rem', fontFamily: 'var(--font-mono)', color: 'var(--accent-cyan)' }}>
                      Expected May 2028 | CGPA: 5.8 / 10.0
                    </span>
                  </div>
                </div>
              </div>

              {/* Technical Skills */}
              <div className="resume-section" style={{ marginBottom: '28px' }}>
                <h3 className="resume-section-title" style={{ fontSize: '1.05rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--accent-primary)', marginBottom: '14px' }}>
                  Technical Skills
                </h3>
                <div className="resume-skills-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
                  <div className="resume-skill-box" style={{ background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-glass)' }}>
                    <strong style={{ fontSize: '0.92rem', color: 'var(--accent-cyan)', display: 'block', marginBottom: '6px' }}>Languages & Core</strong>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>JavaScript (ES6+), Python, SQL, HTML5, CSS3</div>
                  </div>
                  <div className="resume-skill-box" style={{ background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-glass)' }}>
                    <strong style={{ fontSize: '0.92rem', color: 'var(--accent-cyan)', display: 'block', marginBottom: '6px' }}>Frontend</strong>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>React 18, Vite, Redux Toolkit, Recharts, Tailwind CSS, Bootstrap 5, HTML5 Canvas API, jsPDF</div>
                  </div>
                  <div className="resume-skill-box" style={{ background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-glass)' }}>
                    <strong style={{ fontSize: '0.92rem', color: 'var(--accent-cyan)', display: 'block', marginBottom: '6px' }}>Backend & DB</strong>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Node.js, Express.js, Django, REST APIs, PostgreSQL (Hybrid JSONB), MongoDB, SQLite</div>
                  </div>
                  <div className="resume-skill-box" style={{ background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-glass)' }}>
                    <strong style={{ fontSize: '0.92rem', color: 'var(--accent-cyan)', display: 'block', marginBottom: '6px' }}>Tools & Cloud</strong>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Google Drive API v3 (OAuth 2.0), Git, GitHub, Postman, Razorpay API, Cloudinary, Scikit-learn</div>
                  </div>
                </div>
              </div>

              {/* Featured Technical Projects */}
              <div className="resume-section" style={{ marginBottom: '20px' }}>
                <h3 className="resume-section-title" style={{ fontSize: '1.05rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--accent-primary)', marginBottom: '16px' }}>
                  Featured Technical Projects
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {portfolioData.projects.map((proj) => (
                    <div key={proj.id} className="resume-project-card" style={{ background: 'rgba(255,255,255,0.02)', padding: '18px', borderRadius: '12px', border: '1px solid var(--border-glass)' }}>
                      <div className="resume-project-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '8px', marginBottom: '6px' }}>
                        <strong style={{ fontSize: '1.02rem', color: 'var(--text-primary)' }}>{proj.title}</strong>
                      </div>
                      <div className="resume-project-tech" style={{ fontSize: '0.84rem', color: 'var(--accent-emerald)', marginBottom: '8px', fontFamily: 'var(--font-mono)' }}>
                        {proj.technologies.join(' • ')}
                      </div>
                      <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '8px' }}>
                        {proj.summary}
                      </p>
                      <ul style={{ paddingLeft: '20px', color: 'var(--text-muted)', fontSize: '0.84rem', lineHeight: 1.5 }}>
                        {proj.features.map((feat, fIdx) => (
                          <li key={fIdx}>{feat}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .resume-backdrop {
            padding: 10px !important;
          }
          .resume-container {
            padding: 16px 14px !important;
            max-height: 96vh !important;
            border-radius: 14px !important;
          }
          .hide-mobile {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
};
