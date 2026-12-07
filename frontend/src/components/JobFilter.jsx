import React from 'react';
import { Search, MapPin, Filter, RotateCcw } from 'lucide-react';

export const JobFilter = ({ filters, onFilterChange, onReset }) => {
  const jobTypes = ['All', 'Full-time', 'Remote', 'Part-time', 'Contract', 'Internship'];
  const experienceLevels = ['All', 'Entry Level', 'Mid Level', 'Senior Level', 'Lead / Principal'];

  return (
    <aside className="filter-card">
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '20px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, fontSize: '1.05rem' }}>
          <Filter size={18} color="var(--primary)" />
          <span>Filter Jobs</span>
        </div>
        <button
          onClick={onReset}
          className="btn btn-secondary btn-sm"
          style={{ fontSize: '0.78rem', padding: '4px 8px' }}
          title="Reset all filters"
        >
          <RotateCcw size={12} /> Reset
        </button>
      </div>

      {/* Keyword Search */}
      <div className="filter-section">
        <label className="filter-label">Search Keywords</label>
        <div className="search-input-group" style={{ background: 'rgba(0,0,0,0.3)' }}>
          <Search size={16} />
          <input
            type="text"
            placeholder="e.g. React, Engineer..."
            value={filters.keyword}
            onChange={(e) => onFilterChange('keyword', e.target.value)}
          />
        </div>
      </div>

      {/* Location Filter */}
      <div className="filter-section">
        <label className="filter-label">Location</label>
        <div className="search-input-group" style={{ background: 'rgba(0,0,0,0.3)' }}>
          <MapPin size={16} />
          <input
            type="text"
            placeholder="e.g. Remote, San Francisco..."
            value={filters.location}
            onChange={(e) => onFilterChange('location', e.target.value)}
          />
        </div>
      </div>

      {/* Job Type Filter */}
      <div className="filter-section">
        <label className="filter-label">Job Type</label>
        {jobTypes.map((type) => (
          <label key={type} className="filter-option">
            <input
              type="radio"
              name="jobType"
              checked={filters.jobType === type}
              onChange={() => onFilterChange('jobType', type)}
            />
            <span>{type}</span>
          </label>
        ))}
      </div>

      {/* Experience Level Filter */}
      <div className="filter-section">
        <label className="filter-label">Experience Level</label>
        {experienceLevels.map((lvl) => (
          <label key={lvl} className="filter-option">
            <input
              type="radio"
              name="experienceLevel"
              checked={filters.experienceLevel === lvl}
              onChange={() => onFilterChange('experienceLevel', lvl)}
            />
            <span>{lvl}</span>
          </label>
        ))}
      </div>
    </aside>
  );
};

export default JobFilter;
