import { applyLoan } from './controllers/loanController.js';

const mockReq = {
  body: {
    firstName: "John",
    lastName: "Doe",
    email: "test@example.com",
    phoneNumber: "123",
    dob: "2000-01-01",
    address: "st",
    country: "US",
    stateProvince: "NY",
    ssn: "123456789",
    driverLicense: "123",
    employmentStatus: "Employed",
    employerName: "ACME",
    monthlyIncome: "1000",
    bankName: "Bank",
    accountNumber: "123",
    routingNumber: "123"
  },
  headers: {}
};

const mockRes = {
  status: function(s) { this.statusCode = s; return this; },
  json: function(j) { console.log("Response:", this.statusCode, JSON.stringify(j, null, 2)); return this; }
};

// mock validation result
import * as ev from 'express-validator';
ev.validationResult = () => ({ isEmpty: () => true });

applyLoan(mockReq, mockRes).then(console.log).catch(console.error);
