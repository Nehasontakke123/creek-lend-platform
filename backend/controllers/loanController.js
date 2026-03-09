import { query } from '../config/db.js';
import { encrypt } from '../utils/encryption.js';
import { validationResult } from 'express-validator';

export const applyLoan = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const {
    firstName, lastName, email, phoneNumber, dob, address, country, stateProvince,
    ssn, driverLicense, employmentStatus, employerName, monthlyIncome,
    bankName, accountNumber, routingNumber,
    utm_source, utm_medium, utm_campaign, utm_content
  } = req.body;

  const fullName = `${firstName} ${lastName}`.trim();

  try {
    // 1. Insert or get User
    let userId;
    const existingUser = await query('SELECT id FROM users WHERE email = ?', [email]);
    if (existingUser.length > 0) {
      userId = existingUser[0].id;
    } else {
      const result = await query(
        `INSERT INTO users (full_name, email, phone) VALUES (?, ?, ?)`,
        [fullName, email, phoneNumber]
      );
      userId = result.insertId;
    }

    // 2. Encrypt sensitive fields
    const ssnEncrypted = encrypt(ssn);
    const dlEncrypted = encrypt(driverLicense);
    const accountEncrypted = encrypt(accountNumber);

    // 3. Create Loan Application
    await query(
      `INSERT INTO loan_applications (user_id, date_of_birth, address, country, state, ssn_encrypted, driver_license_encrypted, employment_status, employer_name, monthly_income, application_status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Pending')`,
      [userId, dob, address, country, stateProvince, ssnEncrypted, dlEncrypted, employmentStatus, employerName, monthlyIncome]
    );

    // 4. Save Bank Details
    await query(
      `INSERT INTO bank_details (user_id, bank_name, account_number_encrypted, routing_number)
       VALUES (?, ?, ?, ?)`,
      [userId, bankName, accountEncrypted, routingNumber]
    );

    // 5. Insert Tracking Data
    if (utm_source || utm_medium || utm_campaign) {
      await query(
        `INSERT INTO tracking_data (user_id, utm_source, utm_medium, utm_campaign, utm_content)
         VALUES (?, ?, ?, ?, ?)`,
        [userId, utm_source, utm_medium, utm_campaign, utm_content]
      );
    }

    res.status(201).json({ message: 'Loan application submitted successfully' });

  } catch (error) {
    console.error('Apply Loan Error:', error);
    res.status(500).json({ error: 'Server error processing loan application', detail: error.message, stack: error.stack });
  }
};
