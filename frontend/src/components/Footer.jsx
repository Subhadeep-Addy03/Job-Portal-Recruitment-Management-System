import React from 'react';
import { Briefcase, Code, ShieldCheck, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer
      style={{
        borderTop: '1px solid var(--border-color)',
        background: 'rgba(10, 14, 26, 0.95)',
        padding: '50px 0 30px',
        marginTop: '80px',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '36px',
            marginBottom: '40px',
          }}
        >
          <div>
            <div className="brand" style={{ marginBottom: '14px' }}>
              <div className="brand-icon">
                <Briefcase size={20} />
              </div>
              <span className="brand-text">NexHire</span>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '16px' }}>
              Full-Stack Recruitment Management & Job Portal built with MongoDB, Express, React, and Node.js.
            </p>
            <div style={{ display: 'flex', gap: '8px' }}>
              <span className="tag" style={{ background: 'rgba(99, 102, 241, 0.15)', color: '#a5b4fc' }}>MERN Stack</span>
              <span className="tag" style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#6ee7b7' }}>JWT Auth</span>
              <span className="tag" style={{ background: 'rgba(56, 189, 248, 0.15)', color: '#7dd3fc' }}>RBAC</span>
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '16px', color: '#fff' }}>
              For Candidates
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              <li><Link to="/jobs" style={{ transition: 'color 0.2s' }}>Browse All Jobs</Link></li>
              <li><Link to="/jobs?jobType=Remote" style={{ transition: 'color 0.2s' }}>Remote Positions</Link></li>
              <li><Link to="/candidate/applications" style={{ transition: 'color 0.2s' }}>Application Tracker</Link></li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '16px', color: '#fff' }}>
              For Employers
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              <li><Link to="/recruiter/post-job" style={{ transition: 'color 0.2s' }}>Post a Vacancy</Link></li>
              <li><Link to="/recruiter/dashboard" style={{ transition: 'color 0.2s' }}>Candidate Pipeline</Link></li>
              <li><Link to="/login" style={{ transition: 'color 0.2s' }}>Employer Sign In</Link></li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '16px', color: '#fff' }}>
              Interview Ready
            </h4>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: '1.6', marginBottom: '12px' }}>
              Clean 3-tier architecture, password hashing, JWT stateless authentication, role-based guards, and indexed MongoDB queries.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: '#34d399' }}>
              <ShieldCheck size={16} /> Protected Routes Active
            </div>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid rgba(255, 255, 255, 0.06)',
            paddingTop: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
            fontSize: '0.85rem',
            color: 'var(--text-dim)',
          }}
        >
          <div>&copy; {new Date().getFullYear()} NexHire Recruitment System. All rights reserved.</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span>Crafted with</span>
            <Heart size={14} color="#f43f5e" fill="#f43f5e" />
            <span>using MERN Architecture</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
