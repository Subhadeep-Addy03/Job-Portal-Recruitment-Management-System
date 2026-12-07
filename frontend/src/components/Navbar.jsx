import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Briefcase, User, LogOut, PlusCircle, Layers, FileText, ChevronDown } from 'lucide-react';

export const Navbar = () => {
  const { user, logout, isRecruiter, isCandidate } = useAuth();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="container nav-container">
        {/* Brand Logo */}
        <Link to="/" className="brand">
          <div className="brand-icon">
            <Briefcase size={22} strokeWidth={2.5} />
          </div>
          <span className="brand-text">NexHire</span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="nav-links">
          <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} end>
            Home
          </NavLink>
          <NavLink to="/jobs" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Explore Jobs
          </NavLink>

          {isCandidate && (
            <NavLink
              to="/candidate/applications"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              My Applications
            </NavLink>
          )}

          {isRecruiter && (
            <>
              <NavLink
                to="/recruiter/dashboard"
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                Dashboard
              </NavLink>
              <NavLink
                to="/recruiter/post-job"
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                Post a Job
              </NavLink>
            </>
          )}
        </nav>

        {/* Auth State Actions */}
        <div className="nav-auth">
          {user ? (
            <div style={{ position: 'relative' }}>
              <div
                className="user-badge"
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                <div className="user-avatar">
                  {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'left', lineHeight: 1.2 }}>
                  <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>{user.name}</span>
                  <span
                    style={{
                      fontSize: '0.72rem',
                      color: isRecruiter ? '#818cf8' : '#34d399',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                    }}
                  >
                    {isRecruiter ? 'Employer' : 'Candidate'}
                  </span>
                </div>
                <ChevronDown size={14} style={{ color: 'var(--text-muted)' }} />
              </div>

              {/* Dropdown Menu */}
              {dropdownOpen && (
                <div
                  style={{
                    position: 'absolute',
                    top: '110%',
                    right: 0,
                    width: '210px',
                    background: '#131a29',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                    boxShadow: 'var(--shadow-lg)',
                    padding: '8px',
                    zIndex: 200,
                  }}
                >
                  <div style={{ padding: '8px 12px', borderBottom: '1px solid var(--border-color)', marginBottom: '6px' }}>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Signed in as</div>
                    <div style={{ fontSize: '0.88rem', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {user.email}
                    </div>
                  </div>

                  {isCandidate && (
                    <Link
                      to="/candidate/applications"
                      onClick={() => setDropdownOpen(false)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '8px 12px',
                        borderRadius: '6px',
                        fontSize: '0.88rem',
                        color: 'var(--text-main)',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.06)')}
                      onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                    >
                      <FileText size={16} /> My Applications
                    </Link>
                  )}

                  {isRecruiter && (
                    <>
                      <Link
                        to="/recruiter/dashboard"
                        onClick={() => setDropdownOpen(false)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          padding: '8px 12px',
                          borderRadius: '6px',
                          fontSize: '0.88rem',
                          color: 'var(--text-main)',
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.06)')}
                        onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                      >
                        <Layers size={16} /> Recruiter Dashboard
                      </Link>
                      <Link
                        to="/recruiter/post-job"
                        onClick={() => setDropdownOpen(false)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          padding: '8px 12px',
                          borderRadius: '6px',
                          fontSize: '0.88rem',
                          color: 'var(--text-main)',
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.06)')}
                        onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                      >
                        <PlusCircle size={16} /> Post New Job
                      </Link>
                    </>
                  )}

                  <button
                    onClick={handleLogout}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '8px 12px',
                      borderRadius: '6px',
                      fontSize: '0.88rem',
                      color: '#f87171',
                      background: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      textAlign: 'left',
                      marginTop: '4px',
                      borderTop: '1px solid var(--border-color)',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--danger-bg)')}
                    onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                  >
                    <LogOut size={16} /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div style={{ display: 'flex', gap: '10px' }}>
              <Link to="/login" className="btn btn-outline btn-sm">
                Sign In
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                Get Started
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
