import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { X, Send, AlertCircle, CheckCircle2, Link as LinkIcon, Building2 } from 'lucide-react';

export const ApplyModal = ({ job, onClose, onSuccess }) => {
  const { user } = useAuth();
  const [resumeLink, setResumeLink] = useState('https://github.com/my-profile/resume.pdf');
  const [coverLetter, setCoverLetter] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!resumeLink.trim()) {
      setError('Please provide a resume or portfolio link.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const { data } = await api.post(`/applications/${job._id}`, {
        resumeLink,
        coverLetter,
      });

      if (data.success) {
        onSuccess(job._id);
        onClose();
      }
    } catch (err) {
      setError(
        err.response?.data?.message || 'Failed to submit application. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#fff' }}>
              Apply for {job.title}
            </h3>
            <div
              style={{
                fontSize: '0.85rem',
                color: 'var(--text-muted)',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                marginTop: '4px',
              }}
            >
              <Building2 size={14} />
              <span>{job.company}</span> &bull; <span>{job.location}</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="btn btn-secondary btn-sm"
            style={{ padding: '6px', borderRadius: '50%' }}
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          {error && (
            <div className="alert-box alert-error">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Applicant Name</label>
              <input
                type="text"
                className="form-input"
                value={user?.name || ''}
                disabled
                style={{ opacity: 0.7, cursor: 'not-allowed' }}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Applicant Email</label>
              <input
                type="email"
                className="form-input"
                value={user?.email || ''}
                disabled
                style={{ opacity: 0.7, cursor: 'not-allowed' }}
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                Resume / Portfolio URL <span style={{ color: 'var(--danger)' }}>*</span>
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type="url"
                  className="form-input"
                  required
                  placeholder="https://drive.google.com/... or https://github.com/..."
                  value={resumeLink}
                  onChange={(e) => setResumeLink(e.target.value)}
                />
              </div>
              <small style={{ color: 'var(--text-dim)', fontSize: '0.78rem', marginTop: '4px', display: 'block' }}>
                Paste a public link to your CV, Google Drive, or portfolio.
              </small>
            </div>

            <div className="form-group">
              <label className="form-label">Quick Note / Pitch (Optional)</label>
              <textarea
                className="form-textarea"
                rows="3"
                placeholder="Share why you're a great fit for this team..."
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
              ></textarea>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '24px' }}>
              <button
                type="button"
                onClick={onClose}
                className="btn btn-secondary"
                disabled={loading}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? (
                  'Submitting...'
                ) : (
                  <>
                    <Send size={16} /> Submit Application
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ApplyModal;
