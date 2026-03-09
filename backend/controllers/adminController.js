import { query } from '../config/db.js';
import { decrypt } from '../utils/encryption.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your_super_secret_jwt_key_here';

export const loginAdmin = async (req, res) => {
  const { email, password } = req.body;

  try {
    if (email === 'admin@creeklend.com' && password === 'admin123') {
      const token = jwt.sign({ id: 1, role: 'admin' }, JWT_SECRET, { expiresIn: '1d' });
      return res.json({ token, user: { email, role: 'admin' } });
    }
    
    return res.status(401).json({ error: 'Invalid credentials' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

export const getApplications = async (req, res) => {
  try {
    const { status, country, search } = req.query;

    let sql = `
      SELECT a.id, a.application_status as status, a.created_at, u.full_name as first_name, u.email, a.country
      FROM loan_applications a
      JOIN users u ON a.user_id = u.id
      WHERE 1=1
    `;
    const params = [];

    if (status) {
      sql += ` AND a.application_status = ?`;
      params.push(status);
    }
    if (country) {
      sql += ` AND a.country = ?`;
      params.push(country);
    }
    if (search) {
      sql += ` AND (u.full_name LIKE ? OR u.email LIKE ?)`;
      params.push(`%${search}%`, `%${search}%`);
    }

    sql += ' ORDER BY a.created_at DESC';

    const result = await query(sql, params);
    
    res.json(result);
  } catch (error) {
    console.error('Error fetching applications:', error);
    res.status(500).json({ error: 'Server error fetching applications' });
  }
};

export const getApplicationById = async (req, res) => {
  const { id } = req.params;

  try {
    const apps = await query(
      `SELECT a.*, u.full_name, u.email, u.phone 
       FROM loan_applications a 
       JOIN users u ON a.user_id = u.id 
       WHERE a.id = ?`, 
      [id]
    );

    if (apps.length === 0) {
      return res.status(404).json({ error: 'Application not found' });
    }

    const application = apps[0];
    
    // Decrypt fields
    application.ssn_decrypted = decrypt(application.ssn_encrypted);
    application.driver_license_decrypted = decrypt(application.driver_license_encrypted);

    const bankResult = await query(`SELECT * FROM bank_details WHERE user_id = ?`, [application.user_id]);
    if (bankResult.length > 0) {
      application.bank_details = bankResult[0];
      application.bank_details.account_number_decrypted = decrypt(application.bank_details.account_number_encrypted);
    }

    res.json(application);
  } catch (error) {
    console.error('Error fetching application:', error);
    res.status(500).json({ error: 'Server error fetching application' });
  }
};

export const updateApplicationStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    await query('UPDATE loan_applications SET application_status = ? WHERE id = ?', [status, id]);
    res.json({ message: 'Application status updated successfully' });
  } catch (error) {
    console.error('Error updating application:', error);
    res.status(500).json({ error: 'Server error updating application' });
  }
};
