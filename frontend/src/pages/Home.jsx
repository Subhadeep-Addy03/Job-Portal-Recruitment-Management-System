import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import JobCard from '../components/JobCard';
import ApplyModal from '../components/ApplyModal';
import { useAuth } from '../context/AuthContext';
import {
  Search,
  MapPin,
  Briefcase,
  Sparkles,
  ShieldCheck,
  TrendingUp,
  Building2,
  Users,
  CheckCircle,
  ArrowRight,
} from 'lucide-react';

export const Home = () => {
  const navigate = useNavigate();
  const { user, isCandidate } = useAuth();
  const [featuredJobs, setFeaturedJobs] = useState([]);
  const [stats, setStats] = useState({
    totalJobs: 12,
    totalCompanies: 45,
    totalApplications: 140,
    totalUsers: 85,
  });
  const [searchKeyword, setSearchKeyword] = useState('');
  const [searchLocation, setSearchLocation] = useState('');
  const [searchType, setSearchType] = useState('All');
  const [selectedJobForApply, setSelectedJobForApply] = useState(null);
  const [appliedJobIds, setAppliedJobIds] = useState([]);

  useEffect(() => {
    // Fetch stats
    api
      .get('/jobs/stats')
      .then(({ data }) => {
        if (data?.stats) setStats(data.stats);
      })
      .catch((err) => console.log('Stats error:', err));

    // Fetch top jobs
    api
      .get('/jobs')
      .then(({ data }) => {
        if (data?.jobs) setFeaturedJobs(data.jobs.slice(0, 4));
      })
      .catch((err) => console.log('Jobs error:', err));

    // If candidate is logged in, fetch their applications to show "Applied" state
    if (user && isCandidate) {
      api
        .get('/applications/my-applications')
        .then(({ data }) => {
          if (data?.applications) {
            setAppliedJobIds(data.applications.map((app) => app.job?._id));
          }
        })
        .catch((err) => console.log('App fetch error:', err));
    }
  }, [user, isCandidate]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchKeyword.trim()) params.append('keyword', searchKeyword.trim());
    if (searchLocation.trim()) params.append('location', searchLocation.trim());
    if (searchType !== 'All') params.append('jobType', searchType);
    navigate(`/jobs?${params.toString()}`);
  };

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
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-pill">
            <Sparkles size={16} color="#818cf8" />
            <span>Next-Gen MERN Recruitment Ecosystem</span>
          </div>

          <h1 className="hero-title">
            Discover Your Next High-Impact Role with <span className="gradient-text">NexHire</span>
          </h1>

          <p className="hero-subtitle">
            Connecting exceptional engineers with fast-growing tech companies. Fully secured with
            role-based protected routes and automated hiring workflows.
          </p>

          {/* Live Search Bar */}
          <form onSubmit={handleSearchSubmit} className="search-box-wrap">
            <div className="search-input-group">
              <Search size={18} />
              <input
                type="text"
                placeholder="Job title, tech stack, or company..."
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
              />
            </div>

            <div className="search-input-group">
              <MapPin size={18} />
              <input
                type="text"
                placeholder="City, state, or 'Remote'..."
                value={searchLocation}
                onChange={(e) => setSearchLocation(e.target.value)}
              />
            </div>

            <div className="search-input-group" style={{ maxWidth: '160px' }}>
              <Briefcase size={18} />
              <select value={searchType} onChange={(e) => setSearchType(e.target.value)}>
                <option value="All">All Types</option>
                <option value="Full-time">Full-time</option>
                <option value="Remote">Remote</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
              </select>
            </div>

            <button type="submit" className="btn btn-primary" style={{ minWidth: '130px' }}>
              Search Jobs
            </button>
          </form>

          {/* Popular Tag Pills */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              flexWrap: 'wrap',
              marginTop: '20px',
              fontSize: '0.85rem',
              color: 'var(--text-dim)',
            }}
          >
            <span>Trending:</span>
            {['React', 'Node.js', 'Full-time', 'Remote', 'TypeScript', 'Docker'].map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => {
                  setSearchKeyword(tag);
                  navigate(`/jobs?keyword=${encodeURIComponent(tag)}`);
                }}
                className="tag"
                style={{ cursor: 'pointer', transition: 'all 0.2s ease' }}
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Stats Grid */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">{stats.totalJobs}+</div>
              <div className="stat-label">Active Job Openings</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{stats.totalCompanies}+</div>
              <div className="stat-label">Verified Tech Employers</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{stats.totalApplications}+</div>
              <div className="stat-label">Applications Processed</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">99.8%</div>
              <div className="stat-label">Placement Success Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Jobs Section */}
      <section style={{ padding: '40px 0 60px' }}>
        <div className="container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              marginBottom: '32px',
              flexWrap: 'wrap',
              gap: '16px',
            }}
          >
            <div>
              <div
                style={{
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  color: 'var(--primary)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  marginBottom: '6px',
                }}
              >
                Curated Opportunities
              </div>
              <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>Featured Positions</h2>
            </div>
            <Link to="/jobs" className="btn btn-outline btn-sm">
              Explore All Jobs <ArrowRight size={16} />
            </Link>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
              gap: '24px',
            }}
          >
            {featuredJobs.map((job) => (
              <JobCard
                key={job._id}
                job={job}
                onApply={handleApplyClick}
                isApplied={appliedJobIds.includes(job._id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Dual CTA Banner */}
      <section style={{ padding: '40px 0 80px' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '24px',
            }}
          >
            {/* For Candidates */}
            <div
              style={{
                background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.12), rgba(139, 92, 246, 0.05))',
                border: '1px solid rgba(99, 102, 241, 0.25)',
                borderRadius: 'var(--radius-lg)',
                padding: '36px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '12px',
                    background: 'rgba(99, 102, 241, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#a5b4fc',
                    marginBottom: '20px',
                  }}
                >
                  <Users size={22} />
                </div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '12px' }}>
                  Looking for Your Next Role?
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '24px' }}>
                  Browse verified listings from high-growth tech startups and enterprise leaders. Track your
                  application status transparently in real time.
                </p>
              </div>
              <div>
                <Link to="/jobs" className="btn btn-primary">
                  Explore Openings <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            {/* For Employers */}
            <div
              style={{
                background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(6, 182, 212, 0.05))',
                border: '1px solid rgba(16, 185, 129, 0.25)',
                borderRadius: 'var(--radius-lg)',
                padding: '36px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '12px',
                    background: 'rgba(16, 185, 129, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#6ee7b7',
                    marginBottom: '20px',
                  }}
                >
                  <Building2 size={22} />
                </div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '12px' }}>
                  Hiring Tech Talent?
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '24px' }}>
                  Post vacancies in minutes, manage applicants through our intuitive pipeline, and shortlist
                  candidates with automated feedback tracking.
                </p>
              </div>
              <div>
                <Link to="/recruiter/post-job" className="btn btn-outline" style={{ borderColor: 'rgba(16, 185, 129, 0.4)', color: '#6ee7b7' }}>
                  Post a Job Opening <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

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

export default Home;
