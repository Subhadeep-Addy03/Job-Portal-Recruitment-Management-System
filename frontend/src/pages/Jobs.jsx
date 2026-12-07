import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import JobCard from '../components/JobCard';
import JobFilter from '../components/JobFilter';
import ApplyModal from '../components/ApplyModal';
import { useAuth } from '../context/AuthContext';
import { Briefcase, AlertCircle, X, Search, RotateCcw } from 'lucide-react';

export const Jobs = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, isCandidate } = useAuth();

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedJobForApply, setSelectedJobForApply] = useState(null);
  const [appliedJobIds, setAppliedJobIds] = useState([]);

  // Extract filter values from URL or defaults
  const filters = {
    keyword: searchParams.get('keyword') || '',
    location: searchParams.get('location') || '',
    jobType: searchParams.get('jobType') || 'All',
    experienceLevel: searchParams.get('experienceLevel') || 'All',
  };

  const handleFilterChange = (key, value) => {
    const newParams = new URLSearchParams(searchParams);
    if (value && value !== 'All') {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    setSearchParams(newParams);
  };

  const handleResetFilters = () => {
    setSearchParams(new URLSearchParams());
  };

  // Fetch jobs whenever searchParams change
  useEffect(() => {
    const fetchJobs = async () => {
      setLoading(true);
      try {
        const query = searchParams.toString();
        const { data } = await api.get(`/jobs${query ? `?${query}` : ''}`);
        if (data?.jobs) {
          setJobs(data.jobs);
        }
      } catch (error) {
        console.error('Failed to fetch jobs:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, [searchParams]);

  // Fetch candidate applied jobs to show status
  useEffect(() => {
    if (user && isCandidate) {
      api
        .get('/applications/my-applications')
        .then(({ data }) => {
          if (data?.applications) {
            setAppliedJobIds(data.applications.map((app) => app.job?._id));
          }
        })
        .catch((err) => console.log('Apps err:', err));
    }
  }, [user, isCandidate]);

  const handleApplyClick = (job) => {
    if (!user) {
      navigate('/login', { state: { from: { pathname: `/jobs/${job._id}` } } });
      return;
    }
    if (!isCandidate) {
      alert('Recruiters cannot apply for jobs. Please log in as a candidate.');
      return;
    }
    setSelectedJobForApply(job);
  };

  const handleApplySuccess = (jobId) => {
    setAppliedJobIds((prev) => [...prev, jobId]);
  };

  return (
    <div className="container" style={{ padding: '40px 24px' }}>
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: '8px' }}>
          Explore Tech Vacancies
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
          Discover verified engineering, product, and design roles matching your preferences.
        </p>
      </div>

      <div className="explore-layout">
        {/* Left Filter Sidebar */}
        <JobFilter
          filters={filters}
          onFilterChange={handleFilterChange}
          onReset={handleResetFilters}
        />

        {/* Right Job Catalog List */}
        <div>
          {/* Top Results Bar with Count and Active Filter Chips */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '20px',
              flexWrap: 'wrap',
              gap: '12px',
            }}
          >
            <div style={{ fontSize: '0.95rem', color: 'var(--text-muted)', fontWeight: 500 }}>
              Showing <strong style={{ color: '#fff' }}>{jobs.length}</strong> available positions
            </div>

            {/* Active filter pills */}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {filters.keyword && (
                <span className="tag" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  Keyword: {filters.keyword}
                  <X
                    size={12}
                    style={{ cursor: 'pointer' }}
                    onClick={() => handleFilterChange('keyword', '')}
                  />
                </span>
              )}
              {filters.location && (
                <span className="tag" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  Location: {filters.location}
                  <X
                    size={12}
                    style={{ cursor: 'pointer' }}
                    onClick={() => handleFilterChange('location', '')}
                  />
                </span>
              )}
              {filters.jobType !== 'All' && (
                <span className="tag" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  Type: {filters.jobType}
                  <X
                    size={12}
                    style={{ cursor: 'pointer' }}
                    onClick={() => handleFilterChange('jobType', 'All')}
                  />
                </span>
              )}
            </div>
          </div>

          {/* Loading Skeleton or Jobs List */}
          {loading ? (
            <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--text-muted)' }}>
              <div
                className="spinner"
                style={{
                  width: '32px',
                  height: '32px',
                  border: '3px solid rgba(99, 102, 241, 0.2)',
                  borderTopColor: '#6366f1',
                  borderRadius: '50%',
                  margin: '0 auto 16px',
                  animation: 'spin 0.8s linear infinite',
                }}
              ></div>
              <p>Fetching active opportunities...</p>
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
              <Briefcase size={48} color="var(--text-dim)" style={{ marginBottom: '16px' }} />
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '8px' }}>
                No Matching Jobs Found
              </h3>
              <p style={{ color: 'var(--text-muted)', maxWidth: '400px', margin: '0 auto 20px' }}>
                Try adjusting your search criteria or removing filters to see all available roles.
              </p>
              <button onClick={handleResetFilters} className="btn btn-primary btn-sm">
                <RotateCcw size={14} /> Reset All Filters
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {jobs.map((job) => (
                <JobCard
                  key={job._id}
                  job={job}
                  onApply={handleApplyClick}
                  isApplied={appliedJobIds.includes(job._id)}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Apply Modal */}
      {selectedJobForApply && (
        <ApplyModal
          job={selectedJobForApply}
          onClose={() => setSelectedJobForApply(null)}
          onSuccess={handleApplySuccess}
        />
      )}
    </div>
  );
};

export default Jobs;
