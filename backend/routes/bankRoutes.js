import express from 'express';
import { lookupBank } from '../controllers/bankController.js';

const router = express.Router();

router.get('/lookup', lookupBank);

export default router;
