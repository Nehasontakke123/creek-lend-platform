import express from 'express';
import { body } from 'express-validator';
import { applyLoan } from '../controllers/loanController.js';

const router = express.Router();

router.post('/apply', [
  body('firstName').notEmpty().withMessage('First name is required'),
  body('lastName').notEmpty().withMessage('Last name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('phoneNumber').notEmpty(),
  body('dob').notEmpty(),
  body('address').notEmpty(),
  body('country').notEmpty(),
  body('stateProvince').notEmpty(),
  body('ssn').notEmpty().isLength({min: 9}).withMessage('Valid SSN required'),
  body('driverLicense').notEmpty(),
  body('employmentStatus').notEmpty(),
  body('monthlyIncome').isNumeric(),
  body('bankName').notEmpty(),
  body('accountNumber').notEmpty(),
  body('routingNumber').notEmpty()
], applyLoan);

export default router;
