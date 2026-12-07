import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import StatusBadge from '../components/StatusBadge';
import { useAuth } from '../context/AuthContext';
import {
  PlusCircle,
  Users,
  Briefcase,
  ExternalLink,
  Edit,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Building2,
  MapPin,
  X,
  MessageSquare,
  Sparkles,
} from 'lucide-react';

export const RecruiterDashboard = () => {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [feedbackMsg, setFeedbackMsg] = useState('');

  // Active Job Applicants Modal State
  const [selectedJobForApplicants, setSelectedJobForApplicants] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [loadingApplicants, setLoadingApplicants] = useState(false);

  const fetchMyJobs = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/jobs/recruiter/my-jobs');
      if (data?.jobs) {
        setJobs(data.jobs);
      }
    } catch (error) {
      console.error('Failed to load recruiter jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyJobs();
  }, []);

  const handleDeleteJob = async (jobId) => {
    if (
      !window.confirm(
        'Are you sure you want to delete this job posting? All candidate applications for this job will also be removed.'
      )
    ) {
      return;
    }

    try {
      const { data } = await api.delete(`/jobs/${jobId}`);
      if (data.success) {
        setFeedbackMsg('Job posting deleted successfully.');
        setJobs((prev) => prev.filter((j) => j._id !== jobId));
        setTimeout(() => setFeedbackMsg(''), 4000);
      }
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to delete job.');
    }
  };

  const handleOpenApplicants = async (job) => {
    setSelectedJobForApplicants(job);
    setLoadingApplicants(true);
    try {
      const { data } = await api.get(`/applications/job/${job._id}`);
      if (data?.applications) {
        setApplicants(data.applications);
      }
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to fetch applicants');
    } finally {
      setLoadingApplicants(false);
    }
  };

  const handleStatusUpdate = async (applicationId, newStatus, notes) => {
    try {
      const { data } = await api.put(`/applications/${applicationId}/status`, {
        status: newStatus,
        notes,
      });
      if (data.success) {
        // Update local applicant state
        setApplicants((prev) =>
          prev.map((app) => (app._id === applicationId ? { ...app, status: newStatus, notes } : app))
        );
        setFeedbackMsg(`Candidate status updated to "${newStatus}"!`);
        setTimeout(() => setFeedbackMsg(''), 4000);
      }
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to update status');
    }
  };

  // Metrics
  const totalJobs = jobs.length;
  const totalApplications = jobs.reduce((acc, curr) => acc + (curr.applicantCount || 0), 0);
  const activeListings = jobs.filter((j) => j.status === 'active').length;

  return (
    <div className="container" style={{ padding: '40px 24px 80px' }}>
      {/* Recruiter Header */}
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
              color: '#818cf8',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: '4px',
            }}
          >
            Employer Portal (Protected Route)
          </div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>
            {user?.company || 'Recruitment'} Hiring Hub
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginTop: '4px' }}>
            Manage active vacancies, review incoming applicant portfolios, and coordinate hiring pipelines.
          </p>
        </div>

        <Link to="/recruiter/post-job" className="btn btn-primary">
          <PlusCircle size={18} /> Post a New Opening
        </Link>
      </div>

      {feedbackMsg && (
        <div className="alert-box alert-success">
          <CheckCircle2 size={18} />
          <span>{feedbackMsg}</span>
        </div>
      )}

      {/* Metrics Banner */}
      <div className="stats-grid" style={{ margin: '0 0 36px' }}>
        <div className="stat-card">
          <div className="stat-number">{totalJobs}</div>
          <div className="stat-label">Total Jobs Posted</div>
        </div>
        <div className="stat-card">
          <div className="stat-number" style={{ color: '#818cf8' }}>
            {totalApplications}
          </div>
          <div className="stat-label">Total Applicants Received</div>
        </div>
        <div className="stat-card">
          <div className="stat-number" style={{ color: '#34d399' }}>
            {activeListings}
          </div>
          <div className="stat-label">Active Listings</div>
        </div>
      </div>

      {/* Posted Jobs Table */}
      <div style={{ marginBottom: '32px' }}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '16px' }}>
          Your Job Openings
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
            <p>Loading your job listings...</p>
          </div>
        ) : jobs.length === 0 ? (
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-lg)',
              padding: '60px 20px',
              textAlign: 'center',
            }}
          >
            <Briefcase size={48} color="var(--text-dim)" style={{ marginBottom: '14px' }} />
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '8px' }}>
              No Job Openings Yet
            </h3>
            <p style={{ color: 'var(--text-muted)', maxWidth: '420px', margin: '0 auto 20px' }}>
              Create your first job listing to start receiving qualified candidate applications!
            </p>
            <Link to="/recruiter/post-job" className="btn btn-primary btn-sm">
              <PlusCircle size={14} /> Create First Vacancy
            </Link>
          </div>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Job Title</th>
                  <th>Type & Salary</th>
                  <th>Location</th>
                  <th>Applicants</th>
                  <th>Date Posted</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {jobs.map((job) => (
                  <tr key={job._id}>
                    <td>
                      <div style={{ fontWeight: 700, color: '#fff' }}>
                        <Link to={`/jobs/${job._id}`} style={{ color: '#fff' }}>
                          {job.title}
                        </Link>
                      </div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                        {job.company}
                      </div>
                    </td>
                    <td>
                      <div style={{ fontSize: '0.88rem', fontWeight: 600, color: '#34d399' }}>
                        {job.salary}
                      </div>
                      <span className="tag tag-type" style={{ marginTop: '4px', display: 'inline-block' }}>
                        {job.jobType}
                      </span>
                    </td>
                    <td style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                      {job.location}
                    </td>
                    <td>
                      <button
                        onClick={() => handleOpenApplicants(job)}
                        className="btn btn-sm"
                        style={{
                          background:
                            job.applicantCount > 0
                              ? 'rgba(99, 102, 241, 0.18)'
                              : 'rgba(255, 255, 255, 0.05)',
                          color: job.applicantCount > 0 ? '#a5b4fc' : 'var(--text-muted)',
                          border: '1px solid rgba(99, 102, 241, 0.3)',
                        }}
                      >
                        <Users size={14} /> {job.applicantCount || 0} Candidates
                      </button>
                    </td>
                    <td style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                      {new Date(job.createdAt).toLocaleDateString()}
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <Link
                          to={`/recruiter/edit-job/${job._id}`}
                          className="btn btn-secondary btn-sm"
                          style={{ padding: '6px' }}
                          title="Edit Job"
                        >
                          <Edit size={14} />
                        </Link>
                        <button
                          onClick={() => handleDeleteJob(job._id)}
                          className="btn btn-danger btn-sm"
                          style={{ padding: '6px' }}
                          title="Delete Job"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Applicant Review Modal */}
      {selectedJobForApplicants && (
        <div className="modal-overlay" onClick={() => setSelectedJobForApplicants(null)}>
          <div
            className="modal-content"
            style={{ maxWidth: '820px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff' }}>
                  Applicants for {selectedJobForApplicants.title}
                </h3>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                  Total {applicants.length} candidates applied
                </div>
              </div>
              <button
                onClick={() => setSelectedJobForApplicants(null)}
                className="btn btn-secondary btn-sm"
                style={{ padding: '6px', borderRadius: '50%' }}
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-body">
              {loadingApplicants ? (
                <div style={{ textAlign: 'center', padding: '40px 0' }}>
                  <p style={{ color: 'var(--text-muted)' }}>Loading applicants...</p>
                </div>
              ) : applicants.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px 0' }}>
                  <Users size={40} color="var(--text-dim)" style={{ marginBottom: '12px' }} />
                  <p style={{ color: 'var(--text-muted)' }}>
                    No candidates have applied for this position yet.
                  </p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                  {applicants.map((app) => (
                    <ApplicantCard
                      key={app._id}
                      application={app}
                      onUpdateStatus={handleStatusUpdate}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Sub-component for individual applicant card inside modal
const ApplicantCard = ({ application, onUpdateStatus }) => {
  const [status, setStatus] = useState(application.status);
  const [notes, setNotes] = useState(application.notes || '');
  const [isEditingNotes, setIsEditingNotes] = useState(false);

  const candidate = application.applicant || {};

  const handleStatusChange = (newStatus) => {
    setStatus(newStatus);
    onUpdateStatus(application._id, newStatus, notes);
  };

  const handleSaveNotes = () => {
    onUpdateStatus(application._id, status, notes);
    setIsEditingNotes(false);
  };

  return (
    <div
      style={{
        background: 'rgba(255, 255, 255, 0.03)',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius-md)',
        padding: '20px',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          gap: '12px',
          marginBottom: '12px',
        }}
      >
        <div>
          <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#fff' }}>
            {candidate.name || 'Anonymous Applicant'}
          </div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '2px' }}>
            {candidate.email} &bull; {candidate.phone || 'No phone provided'}
          </div>
        </div>

        {/* Status Dropdown */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <StatusBadge status={status} />
          <select
            value={status}
            onChange={(e) => handleStatusChange(e.target.value)}
            className="form-select"
            style={{ padding: '6px 10px', fontSize: '0.82rem', width: 'auto' }}
          >
            <option value="Pending">Pending</option>
            <option value="Reviewed">Reviewed</option>
            <option value="Shortlisted">Shortlisted</option>
            <option value="Accepted">Offer / Accepted</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
      </div>

      {/* Skills */}
      {candidate.skills && candidate.skills.length > 0 && (
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
          {candidate.skills.map((skill, idx) => (
            <span key={idx} className="tag" style={{ fontSize: '0.75rem', padding: '2px 8px' }}>
              {skill}
            </span>
          ))}
        </div>
      )}

      {/* Candidate Pitch / Cover Letter */}
      {application.coverLetter && (
        <div
          style={{
            background: 'rgba(0, 0, 0, 0.2)',
            padding: '10px 14px',
            borderRadius: 'var(--radius-sm)',
            fontSize: '0.88rem',
            color: 'var(--text-muted)',
            marginBottom: '12px',
            fontStyle: 'italic',
          }}
        >
          &ldquo;{application.coverLetter}&rdquo;
        </div>
      )}

      {/* Recruiter Notes Section */}
      <div style={{ marginTop: '12px', paddingTop: '10px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        {isEditingNotes ? (
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <input
              type="text"
              className="form-input"
              style={{ fontSize: '0.85rem', padding: '6px 10px' }}
              placeholder="Add interview feedback or notes..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
            <button onClick={handleSaveNotes} className="btn btn-primary btn-sm">
              Save
            </button>
            <button onClick={() => setIsEditingNotes(false)} className="btn btn-secondary btn-sm">
              Cancel
            </button>
          </div>
        ) : (
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: '0.82rem',
              color: 'var(--text-dim)',
            }}
          >
            <span>
              <strong>Feedback:</strong> {notes || 'No private recruiter notes yet.'}
            </span>
            <button
              onClick={() => setIsEditingNotes(true)}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--primary)',
                cursor: 'pointer',
                fontSize: '0.8rem',
                textDecoration: 'underline',
              }}
            >
              {notes ? 'Edit Note' : '+ Add Note'}
            </button>
          </div>
        )}
      </div>

      {/* Resume Link */}
      <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'flex-end' }}>
        <a
          href={application.resumeLink}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-secondary btn-sm"
          style={{ fontSize: '0.8rem', padding: '5px 12px' }}
        >
          <ExternalLink size={13} /> Open Candidate Resume
        </a>
      </div>
    </div>
  );
};

export default RecruiterDashboard;
