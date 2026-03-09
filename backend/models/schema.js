import { query } from '../config/db.js';

export const initializeDatabase = async () => {
  const createUsersTable = `
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      full_name VARCHAR(255) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      phone VARCHAR(50) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    );
  `;

  const createAdminUsersTable = `
    CREATE TABLE IF NOT EXISTS admin_users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      role VARCHAR(50) DEFAULT 'admin',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;

  const createLoanApplicationsTable = `
    CREATE TABLE IF NOT EXISTS loan_applications (
      id INT AUTO_INCREMENT PRIMARY KEY,
      user_id INT NOT NULL,
      date_of_birth DATE NOT NULL,
      address TEXT NOT NULL,
      country VARCHAR(100) NOT NULL,
      state VARCHAR(100) NOT NULL,
      ssn_encrypted TEXT NOT NULL,
      driver_license_encrypted TEXT NOT NULL,
      employment_status VARCHAR(100) NOT NULL,
      employer_name VARCHAR(255),
      monthly_income DECIMAL(10,2) NOT NULL,
      application_status ENUM('Pending', 'Under Review', 'Approved', 'Rejected') DEFAULT 'Pending',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
  `;

  const createBankDetailsTable = `
    CREATE TABLE IF NOT EXISTS bank_details (
      id INT AUTO_INCREMENT PRIMARY KEY,
      user_id INT NOT NULL,
      account_number_encrypted TEXT NOT NULL,
      routing_number VARCHAR(100) NOT NULL,
      bank_name VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
  `;

  const createTrackingDataTable = `
    CREATE TABLE IF NOT EXISTS tracking_data (
      id INT AUTO_INCREMENT PRIMARY KEY,
      user_id INT NOT NULL,
      utm_source VARCHAR(255),
      utm_medium VARCHAR(255),
      utm_campaign VARCHAR(255),
      utm_content VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
  `;

  try {
    await query(createUsersTable);
    console.log('Users table initialized');

    await query(createAdminUsersTable);
    console.log('Admin Users table initialized');

    await query(createLoanApplicationsTable);
    console.log('Loan Applications table initialized');

    await query(createBankDetailsTable);
    console.log('Bank Details table initialized');

    await query(createTrackingDataTable);
    console.log('Tracking Data table initialized');

  } catch (err) {
    console.error('Error initializing database:', err);
  }
};
