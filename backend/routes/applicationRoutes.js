import express from 'express';
import {
  applyForJob,
  getMyApplications,
  getJobApplicants,
  updateApplicationStatus,
  withdrawApplication,
} from '../controllers/applicationController.js';
import { protect, authorizeRoles } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Candidate endpoints
router.post('/:jobId', protect, authorizeRoles('candidate'), applyForJob);
router.get('/my-applications', protect, authorizeRoles('candidate'), getMyApplications);
router.delete('/:id', protect, authorizeRoles('candidate'), withdrawApplication);

// Recruiter endpoints
router.get('/job/:jobId', protect, authorizeRoles('recruiter'), getJobApplicants);
router.put('/:id/status', protect, authorizeRoles('recruiter'), updateApplicationStatus);

export default router;
