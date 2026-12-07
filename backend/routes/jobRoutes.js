import express from 'express';
import {
  getJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
  getMyJobs,
  getStats,
} from '../controllers/jobController.js';
import { protect, authorizeRoles } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Public routes
router.get('/', getJobs);
router.get('/stats', getStats);

// Recruiter specific routes
router.get('/recruiter/my-jobs', protect, authorizeRoles('recruiter'), getMyJobs);
router.post('/', protect, authorizeRoles('recruiter'), createJob);
router.put('/:id', protect, authorizeRoles('recruiter'), updateJob);
router.delete('/:id', protect, authorizeRoles('recruiter'), deleteJob);

// Public single job route (place after recruiter sub-routes so /recruiter/my-jobs doesn't conflict)
router.get('/:id', getJobById);

export default router;
