import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import StatusBadge from '../components/StatusBadge';
import { useAuth } from '../context/AuthContext';
import {
  FileText,
  Briefcase,
  ExternalLink,
  Trash2,
  AlertCircle,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  ArrowRight,
} from 'lucide-react';

export const CandidateDashboard = () => {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionMessage, setActionMessage] = useState('');

  const fetchMyApplications = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/applications/my-applications');
      if (data?.applications) {
        setApplications(data.applications);
      }
    } catch (error) {
      console.error('Failed to load applications:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyApplications();
  }, []);

  const handleWithdraw = async (applicationId) => {
    if (!window.confirm('Are you sure you want to withdraw this application?')) {
      return;
    }

    try {
      const { data } = await api.delete(`/applications/${applicationId}`);
      if (data.success) {
        setActionMessage('Application withdrawn successfully.');
        setApplications((prev) => prev.filter((app) => app._id !== applicationId));
        setTimeout(() => setActionMessage(''), 4000);
      }
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to withdraw application.');
    }
  };

  // Metrics
  const totalApplied = applications.length;
  const totalShortlisted = applications.filter((a) => a.status === 'Shortlisted').length;
  const totalPending = applications.filter((a) => a.status === 'Pending').length;

  return (
    <div className="container" style={{ padding: '40px 24px 80px' }}>
      {/* Header Profile Banner */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '20px',
          marginBottom: '32px',
        }}
      >
        <div>
          <div
            style={{
              fontSize: '0.82rem',
              fontWeight: 700,
              color: '#34d399',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: '4px',
            }}
          >
            Candidate Portal (Protected Route)
          </div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>Welcome, {user?.name}</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginTop: '4px' }}>
            Monitor interview progression, reviewer feedback, and application statuses.
          </p>
        </div>

        <Link to="/jobs" className="btn btn-primary btn-sm">
          <Briefcase size={16} /> Browse New Jobs
        </Link>
      </div>

      {actionMessage && (
        <div className="alert-box alert-success">
          <CheckCircle2 size={18} />
          <span>{actionMessage}</span>
        </div>
      )}

      {/* Metrics Grid */}
      <div className="stats-grid" style={{ margin: '0 0 36px' }}>
        <div className="stat-card">
          <div className="stat-number">{totalApplied}</div>
          <div className="stat-label">Total Applied</div>
        </div>
        <div className="stat-card">
          <div className="stat-number" style={{ color: '#34d399' }}>
            {totalShortlisted}
          </div>
          <div className="stat-label">Shortlisted for Interview</div>
        </div>
        <div className="stat-card">
          <div className="stat-number" style={{ color: '#fbbf24' }}>
            {totalPending}
          </div>
          <div className="stat-label">Pending Review</div>
        </div>
      </div>

      {/* Applications Table */}
      <div style={{ marginBottom: '24px' }}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '16px' }}>
          My Submitted Applications
        </h3>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
            <div
              className="spinner"
              style={{
                width: '32px',
                height: '32px',
                border: '3px solid rgba(99, 102, 241, 0.2)',
                borderTopColor: '#6366f1',
                borderRadius: '50%',
                margin: '0 auto 14px',
                animation: 'spin 0.8s linear infinite',
              }}
            ></div>
            <p>Fetching your application statuses...</p>
          </div>
        ) : applications.length === 0 ? (
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-lg)',
              padding: '60px 20px',
              textAlign: 'center',
            }}
          >
            <FileText size={48} color="var(--text-dim)" style={{ marginBottom: '14px' }} />
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '8px' }}>
              No applications submitted yet
            </h3>
            <p style={{ color: 'var(--text-muted)', maxWidth: '420px', margin: '0 auto 20px' }}>
              You have not applied for any roles yet. Explore our open positions and submit your resume!
            </p>
            <Link to="/jobs" className="btn btn-primary btn-sm">
              Discover Jobs <ArrowRight size={14} />
            </Link>
          </div>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Position & Company</th>
                  <th>Job Type</th>
                  <th>Applied On</th>
                  <th>Status</th>
                  <th>Recruiter Notes</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {applications.map((app) => (
                  <tr key={app._id}>
                    <td>
                      <div style={{ fontWeight: 700, color: '#fff' }}>
                        {app.job ? (
                          <Link to={`/jobs/${app.job._id}`} style={{ color: '#fff' }}>
                            {app.job.title}
                          </Link>
                        ) : (
                          'Archived Position'
                        )}
                      </div>
                      <div
                        style={{
                          fontSize: '0.85rem',
                          color: 'var(--text-muted)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          marginTop: '2px',
                        }}
                      >
                        <Building2 size={13} /> {app.job?.company || 'Confidential'} &bull;{' '}
                        {app.job?.location}
                      </div>
                    </td>
                    <td>
                      <span className="tag tag-type">{app.job?.jobType || 'Full-time'}</span>
                    </td>
                    <td style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                      {new Date(app.createdAt).toLocaleDateString()}
                    </td>
                    <td>
                      <StatusBadge status={app.status} />
                    </td>
                    <td style={{ fontSize: '0.88rem', color: app.notes ? '#cbd5e1' : 'var(--text-dim)' }}>
                      {app.notes || 'Awaiting initial review from hiring team'}
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <a
                          href={app.resumeLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-secondary btn-sm"
                          style={{ padding: '4px 8px', fontSize: '0.78rem' }}
                          title="View submitted resume"
                        >
                          <ExternalLink size={12} /> Resume
                        </a>
                        {app.status === 'Pending' && (
                          <button
                            onClick={() => handleWithdraw(app._id)}
                            className="btn btn-danger btn-sm"
                            style={{ padding: '4px 8px', fontSize: '0.78rem' }}
                            title="Withdraw application"
                          >
                            <Trash2 size={12} /> Withdraw
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default CandidateDashboard;
