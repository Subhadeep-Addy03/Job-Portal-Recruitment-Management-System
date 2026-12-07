import Job from '../models/Job.js';
import Application from '../models/Application.js';
import User from '../models/User.js';

// @desc    Get all active jobs with search & filter support
// @route   GET /api/jobs
// @access  Public
export const getJobs = async (req, res, next) => {
  try {
    const { keyword, location, jobType, experienceLevel } = req.query;

    let query = { status: 'active' };

    // Text search on title, company, or skills
    if (keyword) {
      query.$or = [
        { title: { $regex: keyword, $options: 'i' } },
        { company: { $regex: keyword, $options: 'i' } },
        { skills: { $in: [new RegExp(keyword, 'i')] } },
      ];
    }

    // Location filter
    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }

    // Job Type filter
    if (jobType && jobType !== 'All') {
      query.jobType = jobType;
    }

    // Experience Level filter
    if (experienceLevel && experienceLevel !== 'All') {
      query.experienceLevel = experienceLevel;
    }

    const jobs = await Job.find(query)
      .populate('employer', 'name email company')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: jobs.length,
      jobs,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single job by ID
// @route   GET /api/jobs/:id
// @access  Public
export const getJobById = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id).populate(
      'employer',
      'name email company bio'
    );

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found',
      });
    }

    res.status(200).json({
      success: true,
      job,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new job posting
// @route   POST /api/jobs
// @access  Private (Recruiter only)
export const createJob = async (req, res, next) => {
  try {
    const {
      title,
      company,
      location,
      jobType,
      experienceLevel,
      salary,
      description,
      requirements,
      responsibilities,
      benefits,
      skills,
    } = req.body;

    const job = await Job.create({
      title,
      company: company || req.user.company || 'Tech Innovations Inc.',
      location,
      jobType,
      experienceLevel,
      salary,
      description,
      requirements: Array.isArray(requirements)
        ? requirements
        : requirements
        ? requirements.split('\n').filter(Boolean)
        : [],
      responsibilities: Array.isArray(responsibilities)
        ? responsibilities
        : responsibilities
        ? responsibilities.split('\n').filter(Boolean)
        : [],
      benefits: Array.isArray(benefits)
        ? benefits
        : benefits
        ? benefits.split('\n').filter(Boolean)
        : [],
      skills: Array.isArray(skills)
        ? skills
        : skills
        ? skills.split(',').map((s) => s.trim()).filter(Boolean)
        : [],
      employer: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: 'Job created successfully',
      job,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a job posting
// @route   PUT /api/jobs/:id
// @access  Private (Recruiter only, owner)
export const updateJob = async (req, res, next) => {
  try {
    let job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found',
      });
    }

    // Verify ownership
    if (job.employer.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this job',
      });
    }

    const updateData = { ...req.body };
    if (typeof updateData.requirements === 'string') {
      updateData.requirements = updateData.requirements.split('\n').filter(Boolean);
    }
    if (typeof updateData.responsibilities === 'string') {
      updateData.responsibilities = updateData.responsibilities.split('\n').filter(Boolean);
    }
    if (typeof updateData.benefits === 'string') {
      updateData.benefits = updateData.benefits.split('\n').filter(Boolean);
    }
    if (typeof updateData.skills === 'string') {
      updateData.skills = updateData.skills.split(',').map((s) => s.trim()).filter(Boolean);
    }

    job = await Job.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      message: 'Job updated successfully',
      job,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a job posting & its applications
// @route   DELETE /api/jobs/:id
// @access  Private (Recruiter only, owner)
export const deleteJob = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found',
      });
    }

    // Verify ownership
    if (job.employer.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this job',
      });
    }

    // Delete all applications for this job
    await Application.deleteMany({ job: job._id });
    await job.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Job and associated applications deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get jobs posted by the logged-in recruiter with applicant count
// @route   GET /api/jobs/recruiter/my-jobs
// @access  Private (Recruiter only)
export const getMyJobs = async (req, res, next) => {
  try {
    const jobs = await Job.find({ employer: req.user._id }).sort({ createdAt: -1 });

    // Attach applicant count to each job
    const jobsWithCounts = await Promise.all(
      jobs.map(async (job) => {
        const applicantCount = await Application.countDocuments({ job: job._id });
        return {
          ...job.toObject(),
          applicantCount,
        };
      })
    );

    res.status(200).json({
      success: true,
      count: jobsWithCounts.length,
      jobs: jobsWithCounts,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get platform statistics
// @route   GET /api/jobs/stats
// @access  Public
export const getStats = async (req, res, next) => {
  try {
    const totalJobs = await Job.countDocuments({ status: 'active' });
    const totalCompanies = (await Job.distinct('company')).length;
    const totalApplications = await Application.countDocuments();
    const totalUsers = await User.countDocuments();

    res.status(200).json({
      success: true,
      stats: {
        totalJobs,
        totalCompanies: Math.max(totalCompanies, 45),
        totalApplications,
        totalUsers,
      },
    });
  } catch (error) {
    next(error);
  }
};
