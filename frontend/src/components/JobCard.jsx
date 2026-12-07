import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Briefcase, DollarSign, ArrowRight, Building2, CheckCircle2 } from 'lucide-react';

export const JobCard = ({ job, onApply, isApplied = false }) => {
  // Generate consistent initials from company name
  const companyInitial = job.company ? job.company.charAt(0).toUpperCase() : 'C';

  return (
    <div className="job-card">
      <div>
        <div className="job-card-top">
          <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
            <div className="company-badge-icon">{companyInitial}</div>
            <div>
              <Link to={`/jobs/${job._id}`}>
                <h3 className="job-card-title">{job.title}</h3>
              </Link>
              <div className="job-card-company">
                <Building2 size={15} />
                <span>{job.company}</span>
              </div>
            </div>
          </div>
          <span className="tag tag-type">{job.jobType}</span>
        </div>

        <div className="job-meta-row">
          <div className="job-meta-item">
            <MapPin size={15} color="var(--text-dim)" />
            <span>{job.location}</span>
          </div>
          <div className="job-meta-item">
            <Briefcase size={15} color="var(--text-dim)" />
            <span>{job.experienceLevel || 'Mid Level'}</span>
          </div>
        </div>

        <p
          style={{
            color: 'var(--text-muted)',
            fontSize: '0.9rem',
            lineHeight: '1.5',
            marginBottom: '16px',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {job.description}
        </p>

        {job.skills && job.skills.length > 0 && (
          <div className="tag-list">
            {job.skills.slice(0, 4).map((skill, idx) => (
              <span key={idx} className="tag">
                {skill}
              </span>
            ))}
            {job.skills.length > 4 && (
              <span className="tag" style={{ color: 'var(--primary)' }}>
                +{job.skills.length - 4} more
              </span>
            )}
          </div>
        )}
      </div>

      <div className="job-card-footer">
        <div className="salary-tag">{job.salary}</div>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <Link to={`/jobs/${job._id}`} className="btn btn-secondary btn-sm">
            Details
          </Link>
          {onApply && (
            <button
              onClick={() => onApply(job)}
              disabled={isApplied}
              className={`btn btn-sm ${isApplied ? 'btn-secondary' : 'btn-primary'}`}
              style={{ minWidth: '95px' }}
            >
              {isApplied ? (
                <>
                  <CheckCircle2 size={14} color="#10b981" /> Applied
                </>
              ) : (
                <>
                  Apply <ArrowRight size={14} />
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobCard;
