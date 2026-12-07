import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Briefcase, User, Building2, AlertCircle, Sparkles } from 'lucide-react';

export const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [role, setRole] = useState('candidate');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [company, setCompany] = useState('');
  const [skills, setSkills] = useState('');
  const [bio, setBio] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setError('Please fill in all required fields.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const data = await register({
        name,
        email,
        password,
        role,
        company: role === 'recruiter' ? company : '',
        skills: role === 'candidate' ? skills : '',
        bio,
      });

      if (data.user.role === 'recruiter') {
        navigate('/recruiter/dashboard', { replace: true });
      } else {
        navigate('/candidate/applications', { replace: true });
      }
    } catch (err) {
      setError(
        err.response?.data?.message || 'Registration failed. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card" style={{ maxWidth: '520px' }}>
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div
            className="brand-icon"
            style={{ margin: '0 auto 16px', width: '48px', height: '48px' }}
          >
            <Briefcase size={26} />
          </div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '6px' }}>
            Create Your Account
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Join NexHire to connect with top tech teams worldwide
          </p>
        </div>

        {/* Role Selection Tabs */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '10px',
            background: 'rgba(0, 0, 0, 0.3)',
            padding: '4px',
            borderRadius: 'var(--radius-md)',
            marginBottom: '24px',
          }}
        >
          <button
            type="button"
            onClick={() => setRole('candidate')}
            style={{
              padding: '10px',
              border: 'none',
              borderRadius: 'var(--radius-sm)',
              background: role === 'candidate' ? 'var(--primary)' : 'transparent',
              color: role === 'candidate' ? '#fff' : 'var(--text-muted)',
              fontWeight: 600,
              fontSize: '0.9rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              transition: 'all 0.2s ease',
            }}
          >
            <User size={16} /> Job Seeker
          </button>
          <button
            type="button"
            onClick={() => setRole('recruiter')}
            style={{
              padding: '10px',
              border: 'none',
              borderRadius: 'var(--radius-sm)',
              background: role === 'recruiter' ? 'var(--primary)' : 'transparent',
              color: role === 'recruiter' ? '#fff' : 'var(--text-muted)',
              fontWeight: 600,
              fontSize: '0.9rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              transition: 'all 0.2s ease',
            }}
          >
            <Building2 size={16} /> Employer / Recruiter
          </button>
        </div>

        {error && (
          <div className="alert-box alert-error">
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name *</label>
            <input
              type="text"
              className="form-input"
              placeholder="e.g. Alex Morgan"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email Address *</label>
            <input
              type="email"
              className="form-input"
              placeholder="alex@example.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password *</label>
            <input
              type="password"
              className="form-input"
              placeholder="Minimum 6 characters"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {role === 'recruiter' ? (
            <div className="form-group">
              <label className="form-label">Company / Organization *</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. TechFlow Dynamics"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />
            </div>
          ) : (
            <div className="form-group">
              <label className="form-label">Top Skills (Comma Separated)</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. React, Node.js, TypeScript, Docker"
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
              />
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Short Bio (Optional)</label>
            <textarea
              className="form-textarea"
              rows="2"
              placeholder={
                role === 'recruiter'
                  ? 'Briefly describe your hiring goals...'
                  : 'Briefly summarize your engineering background...'
              }
              value={bio}
              onChange={(e) => setBio(e.target.value)}
            ></textarea>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '10px' }}
            disabled={loading}
          >
            {loading ? 'Creating Account...' : `Register as ${role === 'recruiter' ? 'Employer' : 'Candidate'}`}
          </button>
        </form>

        <div
          style={{
            textAlign: 'center',
            marginTop: '24px',
            paddingTop: '20px',
            borderTop: '1px solid rgba(255, 255, 255, 0.06)',
            fontSize: '0.9rem',
            color: 'var(--text-muted)',
          }}
        >
          Already have an account?{' '}
          <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 600 }}>
            Sign In here
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
