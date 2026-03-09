import express from 'express';
import { getApplications, getApplicationById, updateApplicationStatus, loginAdmin } from '../controllers/adminController.js';
import { verifyAdminToken } from '../middleware/auth.js';

const router = express.Router();

router.post('/login', loginAdmin);
router.get('/applications', verifyAdminToken, getApplications);
router.get('/application/:id', verifyAdminToken, getApplicationById);
router.patch('/application/:id/status', verifyAdminToken, updateApplicationStatus);

export default router;
