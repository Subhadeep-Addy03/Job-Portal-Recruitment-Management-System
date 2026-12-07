import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import ApplyModal from '../components/ApplyModal';
import { useAuth } from '../context/AuthContext';
import {
  Building2,
  MapPin,
  Briefcase,
  DollarSign,
  ArrowLeft,
  CheckCircle2,
  Calendar,
  Share2,
  Sparkles,
  Award,
} from 'lucide-react';

export const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isCandidate } = useAuth();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isApplied, setIsApplied] = useState(false);
  const [showApplyModal, setShowApplyModal] = useState(false);

  useEffect(() => {
    const fetchJobDetails = async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/jobs/${id}`);
        if (data?.job) {
          setJob(data.job);
        }
      } catch (error) {
        console.error('Job fetch error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchJobDetails();

    // Check if user has already applied
    if (user && isCandidate) {
      api
        .get('/applications/my-applications')
        .then(({ data }) => {
          if (data?.applications) {
            const hasApplied = data.applications.some((app) => app.job?._id === id);
            setIsApplied(hasApplied);
          }
        })
        .catch((err) => console.log('App check err:', err));
    }
  }, [id, user, isCandidate]);

  const handleApplyClick = () => {
    if (!user) {
      navigate('/login', { state: { from: { pathname: `/jobs/${id}` } } });
      return;
    }
    if (!isCandidate) {
      alert('Recruiters cannot apply for jobs. Please log in as a candidate.');
      return;
    }
    setShowApplyModal(true);
  };

  const handleApplySuccess = () => {
    setIsApplied(true);
  };

  if (loading) {
    return (
      <div className="container" style={{ padding: '80px 24px', textAlign: 'center' }}>
        <div
          className="spinner"
          style={{
            width: '36px',
            height: '36px',
            border: '3px solid rgba(99, 102, 241, 0.2)',
            borderTopColor: '#6366f1',
            borderRadius: '50%',
            margin: '0 auto 16px',
            animation: 'spin 0.8s linear infinite',
          }}
        ></div>
        <p style={{ color: 'var(--text-muted)' }}>Loading job details...</p>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="container" style={{ padding: '80px 24px', textAlign: 'center' }}>
        <h2>Job Not Found</h2>
        <p style={{ color: 'var(--text-muted)', margin: '14px 0 24px' }}>
          The job posting you are looking for may have expired or been removed.
        </p>
        <Link to="/jobs" className="btn btn-primary">
          Back to Jobs
        </Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '40px 24px 80px' }}>
      {/* Back button */}
      <Link
        to="/jobs"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          color: 'var(--text-muted)',
          fontSize: '0.9rem',
          marginBottom: '24px',
          transition: 'color 0.2s ease',
        }}
      >
        <ArrowLeft size={16} /> Back to Openings
      </Link>

      {/* Header Banner */}
      <div
        style={{
          background: 'var(--bg-card)',
          backdropFilter: 'blur(16px)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-lg)',
          padding: '36px',
          marginBottom: '32px',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: '24px',
          }}
        >
          <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
            <div
              className="company-badge-icon"
              style={{ width: '64px', height: '64px', fontSize: '1.6rem' }}
            >
              {job.company ? job.company.charAt(0).toUpperCase() : 'C'}
            </div>
            <div>
              <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '8px' }}>
                {job.title}
              </h1>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  color: 'var(--text-muted)',
                  fontSize: '0.95rem',
                  flexWrap: 'wrap',
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Building2 size={16} /> {job.company}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <MapPin size={16} /> {job.location}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Calendar size={16} /> Posted {new Date(job.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>

          {/* Action button */}
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <button
              onClick={handleApplyClick}
              disabled={isApplied}
              className={`btn btn-lg ${isApplied ? 'btn-secondary' : 'btn-primary'}`}
              style={{ minWidth: '160px' }}
            >
              {isApplied ? (
                <>
                  <CheckCircle2 size={18} color="#10b981" /> Applied
                </>
              ) : (
                <>Apply Now</>
              )}
            </button>
          </div>
        </div>

        {/* Quick Highlights Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '16px',
            marginTop: '28px',
            paddingTop: '24px',
            borderTop: '1px solid rgba(255, 255, 255, 0.06)',
          }}
        >
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>
              Offered Salary
            </div>
            <div style={{ fontSize: '1.15rem', fontWeight: 700, color: '#34d399', marginTop: '4px' }}>
              {job.salary}
            </div>
          </div>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>
              Employment Type
            </div>
            <div style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', marginTop: '4px' }}>
              {job.jobType}
            </div>
          </div>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>
              Experience Level
            </div>
            <div style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', marginTop: '4px' }}>
              {job.experienceLevel || 'Mid Level'}
            </div>
          </div>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>
              Hiring Organization
            </div>
            <div style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', marginTop: '4px' }}>
              {job.employer?.name || 'Verified Recruiter'}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '32px', alignItems: 'start' }}>
        {/* Left Specification Column */}
        <div
          style={{
            background: 'var(--bg-card)',
            backdropFilter: 'blur(12px)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-lg)',
            padding: '36px',
          }}
        >
          <section style={{ marginBottom: '32px' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '14px', color: '#fff' }}>
              Role Overview
            </h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: '1.8', fontSize: '0.98rem' }}>
              {job.description}
            </p>
          </section>

          {job.responsibilities && job.responsibilities.length > 0 && (
            <section style={{ marginBottom: '32px' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '14px', color: '#fff' }}>
                Key Responsibilities
              </h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {job.responsibilities.map((item, idx) => (
                  <li
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '10px',
                      color: 'var(--text-muted)',
                      lineHeight: '1.6',
                    }}
                  >
                    <span style={{ color: 'var(--primary)', marginTop: '4px' }}>&bull;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {job.requirements && job.requirements.length > 0 && (
            <section style={{ marginBottom: '32px' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '14px', color: '#fff' }}>
                Candidate Requirements
              </h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {job.requirements.map((item, idx) => (
                  <li
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '10px',
                      color: 'var(--text-muted)',
                      lineHeight: '1.6',
                    }}
                  >
                    <span style={{ color: '#34d399', marginTop: '4px' }}>&check;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {job.benefits && job.benefits.length > 0 && (
            <section>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '14px', color: '#fff' }}>
                Benefits & Perks
              </h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {job.benefits.map((item, idx) => (
                  <li
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '10px',
                      color: 'var(--text-muted)',
                      lineHeight: '1.6',
                    }}
                  >
                    <Award size={16} color="#818cf8" style={{ marginTop: '4px', flexShrink: 0 }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {/* Right Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Tech Stack */}
          {job.skills && job.skills.length > 0 && (
            <div
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-lg)',
                padding: '24px',
              }}
            >
              <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '14px', color: '#fff' }}>
                Relevant Technologies
              </h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {job.skills.map((skill, idx) => (
                  <span key={idx} className="tag" style={{ background: 'rgba(99, 102, 241, 0.12)', color: '#c7d2fe' }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Company Card */}
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-lg)',
              padding: '24px',
            }}
          >
            <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '12px', color: '#fff' }}>
              About {job.company}
            </h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '16px' }}>
              {job.employer?.bio ||
                `${job.company} is an innovative organization leveraging modern engineering practices to build world-class products.`}
            </p>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-dim)' }}>
              Verified Employer ID: {job.employer?._id?.substring(0, 10)}...
            </div>
          </div>

          {/* Quick Apply Card */}
          <div
            style={{
              background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(139, 92, 246, 0.1))',
              border: '1px solid rgba(99, 102, 241, 0.3)',
              borderRadius: 'var(--radius-lg)',
              padding: '24px',
              textAlign: 'center',
            }}
          >
            <Sparkles size={24} color="#818cf8" style={{ margin: '0 auto 12px' }} />
            <h4 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '8px' }}>
              Ready to take the leap?
            </h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: '16px' }}>
              Submit your resume directly to {job.company}'s hiring team.
            </p>
            <button
              onClick={handleApplyClick}
              disabled={isApplied}
              className={`btn btn-primary ${isApplied ? 'btn-secondary' : ''}`}
              style={{ width: '100%' }}
            >
              {isApplied ? 'Application Submitted' : 'Submit Application'}
            </button>
          </div>
        </div>
      </div>

      {/* Apply Modal */}
      {showApplyModal && (
        <ApplyModal
          job={job}
          onClose={() => setShowApplyModal(false)}
          onSuccess={handleApplySuccess}
        />
      )}
    </div>
  );
};

export default JobDetails;
