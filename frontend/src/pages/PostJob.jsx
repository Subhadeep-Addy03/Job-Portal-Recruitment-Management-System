import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import {
  Briefcase,
  Building2,
  MapPin,
  DollarSign,
  PlusCircle,
  AlertCircle,
  CheckCircle2,
  ArrowLeft,
  Save,
} from 'lucide-react';

export const PostJob = () => {
  const { id } = useParams(); // If id present, it's edit mode
  const navigate = useNavigate();
  const { user } = useAuth();

  const isEditMode = Boolean(id);

  const [formData, setFormData] = useState({
    title: '',
    company: user?.company || '',
    location: '',
    jobType: 'Full-time',
    experienceLevel: 'Mid Level',
    salary: '$120,000 - $150,000 / yr',
    description: '',
    requirements: '',
    responsibilities: '',
    benefits: '',
    skills: '',
    status: 'active',
  });

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEditMode);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // If in edit mode, fetch existing job data
  useEffect(() => {
    if (isEditMode) {
      const fetchJobToEdit = async () => {
        try {
          const { data } = await api.get(`/jobs/${id}`);
          if (data?.job) {
            const j = data.job;
            setFormData({
              title: j.title || '',
              company: j.company || '',
              location: j.location || '',
              jobType: j.jobType || 'Full-time',
              experienceLevel: j.experienceLevel || 'Mid Level',
              salary: j.salary || '',
              description: j.description || '',
              requirements: Array.isArray(j.requirements) ? j.requirements.join('\n') : '',
              responsibilities: Array.isArray(j.responsibilities)
                ? j.responsibilities.join('\n')
                : '',
              benefits: Array.isArray(j.benefits) ? j.benefits.join('\n') : '',
              skills: Array.isArray(j.skills) ? j.skills.join(', ') : '',
              status: j.status || 'active',
            });
          }
        } catch (err) {
          setError('Failed to load job for editing');
        } finally {
          setFetching(false);
        }
      };

      fetchJobToEdit();
    }
  }, [id, isEditMode]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.company || !formData.location || !formData.description) {
      setError('Please fill in all mandatory fields.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      if (isEditMode) {
        await api.put(`/jobs/${id}`, formData);
        setSuccessMsg('Job posting updated successfully!');
      } else {
        await api.post('/jobs', formData);
        setSuccessMsg('Job posting created and published live!');
      }

      setTimeout(() => {
        navigate('/recruiter/dashboard');
      }, 1200);
    } catch (err) {
      setError(err.response?.data?.message || 'Error processing job submission');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="container" style={{ padding: '80px 24px', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-muted)' }}>Loading job data...</p>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '40px 24px 80px', maxWidth: '840px' }}>
      <Link
        to="/recruiter/dashboard"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          color: 'var(--text-muted)',
          fontSize: '0.9rem',
          marginBottom: '20px',
        }}
      >
        <ArrowLeft size={16} /> Back to Recruiter Dashboard
      </Link>

      <div
        style={{
          background: 'var(--bg-card)',
          backdropFilter: 'blur(16px)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-lg)',
          padding: '36px',
        }}
      >
        <div style={{ marginBottom: '28px' }}>
          <h1 style={{ fontSize: '1.85rem', fontWeight: 800 }}>
            {isEditMode ? 'Edit Job Opening' : 'Post a New Vacancy'}
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginTop: '4px' }}>
            Publish your opening to verified candidates across the developer network.
          </p>
        </div>

        {error && (
          <div className="alert-box alert-error">
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        {successMsg && (
          <div className="alert-box alert-success">
            <CheckCircle2 size={18} />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div className="form-group">
              <label className="form-label">Job Title *</label>
              <input
                type="text"
                name="title"
                required
                className="form-input"
                placeholder="e.g. Senior Frontend Engineer"
                value={formData.title}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Company Name *</label>
              <input
                type="text"
                name="company"
                required
                className="form-input"
                placeholder="e.g. TechFlow Dynamics"
                value={formData.company}
                onChange={handleChange}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div className="form-group">
              <label className="form-label">Location *</label>
              <input
                type="text"
                name="location"
                required
                className="form-input"
                placeholder="e.g. San Francisco, CA (Remote) or Hybrid"
                value={formData.location}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Salary Range *</label>
              <input
                type="text"
                name="salary"
                required
                className="form-input"
                placeholder="e.g. $130,000 - $160,000 / yr"
                value={formData.salary}
                onChange={handleChange}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div className="form-group">
              <label className="form-label">Job Type</label>
              <select
                name="jobType"
                className="form-select"
                value={formData.jobType}
                onChange={handleChange}
              >
                <option value="Full-time">Full-time</option>
                <option value="Remote">Remote</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Internship">Internship</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Experience Level</label>
              <select
                name="experienceLevel"
                className="form-select"
                value={formData.experienceLevel}
                onChange={handleChange}
              >
                <option value="Entry Level">Entry Level</option>
                <option value="Mid Level">Mid Level</option>
                <option value="Senior Level">Senior Level</option>
                <option value="Lead / Principal">Lead / Principal</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Detailed Job Description *</label>
            <textarea
              name="description"
              required
              rows="4"
              className="form-textarea"
              placeholder="Outline the mission of this role and the core problems the candidate will solve..."
              value={formData.description}
              onChange={handleChange}
            ></textarea>
          </div>

          <div className="form-group">
            <label className="form-label">Key Responsibilities (One per line)</label>
            <textarea
              name="responsibilities"
              rows="3"
              className="form-textarea"
              placeholder="Architect scalable microservices in Node.js&#10;Lead sprint planning and code reviews&#10;Collaborate with product designers"
              value={formData.responsibilities}
              onChange={handleChange}
            ></textarea>
          </div>

          <div className="form-group">
            <label className="form-label">Requirements & Qualifications (One per line)</label>
            <textarea
              name="requirements"
              rows="3"
              className="form-textarea"
              placeholder="3+ years of professional React and Node.js experience&#10;Deep understanding of MongoDB queries and indexing&#10;Experience writing automated tests"
              value={formData.requirements}
              onChange={handleChange}
            ></textarea>
          </div>

          <div className="form-group">
            <label className="form-label">Benefits & Perks (One per line)</label>
            <textarea
              name="benefits"
              rows="2"
              className="form-textarea"
              placeholder="Unlimited Paid Time Off (PTO)&#10;Annual learning stipend ($2,500)&#10;Comprehensive medical and dental coverage"
              value={formData.benefits}
              onChange={handleChange}
            ></textarea>
          </div>

          <div className="form-group">
            <label className="form-label">Required Skills (Comma separated)</label>
            <input
              type="text"
              name="skills"
              className="form-input"
              placeholder="React, Node.js, Express, MongoDB, Docker, TypeScript"
              value={formData.skills}
              onChange={handleChange}
            />
          </div>

          {isEditMode && (
            <div className="form-group">
              <label className="form-label">Listing Status</label>
              <select
                name="status"
                className="form-select"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="active">Active (Accepting Applications)</option>
                <option value="closed">Closed</option>
              </select>
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '14px', marginTop: '30px' }}>
            <Link to="/recruiter/dashboard" className="btn btn-secondary">
              Cancel
            </Link>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? (
                'Saving...'
              ) : (
                <>
                  <Save size={16} /> {isEditMode ? 'Update Vacancy' : 'Publish Job Opening'}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostJob;
