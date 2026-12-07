import Application from '../models/Application.js';
import Job from '../models/Job.js';

// @desc    Apply for a job
// @route   POST /api/applications/:jobId
// @access  Private (Candidate only)
export const applyForJob = async (req, res, next) => {
  try {
    const { jobId } = req.params;
    const { resumeLink, coverLetter } = req.body;

    if (!resumeLink) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid resume or portfolio URL',
      });
    }

    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found',
      });
    }

    if (job.status !== 'active') {
      return res.status(400).json({
        success: false,
        message: 'This job listing is no longer accepting applications',
      });
    }

    // Check if candidate already applied
    const alreadyApplied = await Application.findOne({
      job: jobId,
      applicant: req.user._id,
    });

    if (alreadyApplied) {
      return res.status(400).json({
        success: false,
        message: 'You have already applied for this position',
      });
    }

    const application = await Application.create({
      job: jobId,
      applicant: req.user._id,
      resumeLink,
      coverLetter: coverLetter || '',
      status: 'Pending',
    });

    res.status(201).json({
      success: true,
      message: 'Application submitted successfully! Track status in your dashboard.',
      application,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all applications submitted by logged-in candidate
// @route   GET /api/applications/my-applications
// @access  Private (Candidate only)
export const getMyApplications = async (req, res, next) => {
  try {
    const applications = await Application.find({ applicant: req.user._id })
      .populate({
        path: 'job',
        select: 'title company location salary jobType status employer',
        populate: {
          path: 'employer',
          select: 'name email company',
        },
      })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: applications.length,
      applications,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all applicants for a specific job posting
// @route   GET /api/applications/job/:jobId
// @access  Private (Recruiter only, job owner)
export const getJobApplicants = async (req, res, next) => {
  try {
    const { jobId } = req.params;

    const job = await Job.findById(jobId);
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
        message: 'Not authorized to view applicants for this job',
      });
    }

    const applications = await Application.find({ job: jobId })
      .populate('applicant', 'name email phone skills bio')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: applications.length,
      jobTitle: job.title,
      company: job.company,
      applications,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update application status (Pending -> Reviewed -> Shortlisted -> Rejected -> Accepted)
// @route   PUT /api/applications/:id/status
// @access  Private (Recruiter only)
export const updateApplicationStatus = async (req, res, next) => {
  try {
    const { status, notes } = req.body;

    const validStatuses = ['Pending', 'Reviewed', 'Shortlisted', 'Rejected', 'Accepted'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status. Choose from: ${validStatuses.join(', ')}`,
      });
    }

    const application = await Application.findById(req.params.id).populate('job');
    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found',
      });
    }

    // Verify recruiter owns the job
    if (application.job.employer.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update status for this job application',
      });
    }

    application.status = status;
    if (notes !== undefined) application.notes = notes;
    await application.save();

    res.status(200).json({
      success: true,
      message: `Candidate application marked as "${status}"`,
      application,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Withdraw application
// @route   DELETE /api/applications/:id
// @access  Private (Candidate only, owner)
export const withdrawApplication = async (req, res, next) => {
  try {
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found',
      });
    }

    if (application.applicant.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to withdraw this application',
      });
    }

    await application.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Application withdrawn successfully',
    });
  } catch (error) {
    next(error);
  }
};
