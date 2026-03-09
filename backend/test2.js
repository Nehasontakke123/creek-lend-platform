import { query } from './config/db.js';

(async () => {
    try {
        const payload = {
            firstName: "John", lastName: "Doe", email: "test@example.com", phoneNumber: "123",
            dob: "2000-01-01", address: "st", country: "US", stateProvince: "NY",
            ssn: "123456789", driverLicense: "123", employmentStatus: "Employed", employerName: "ACME", monthlyIncome: "1000",
            bankName: "Bank", accountNumber: "123", routingNumber: "123"
        };
        const fullName = `${payload.firstName} ${payload.lastName}`.trim();
        let userId;
        const result = await query(
            `INSERT INTO users (full_name, email, phone) VALUES (?, ?, ?)`,
            [fullName, payload.email, payload.phoneNumber]
        );
        userId = result.insertId;

        await query(
            `INSERT INTO loan_applications (user_id, date_of_birth, address, country, state, ssn_encrypted, driver_license_encrypted, employment_status, employer_name, monthly_income, application_status)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Pending')`,
            [userId, payload.dob, payload.address, payload.country, payload.stateProvince, "enc_ssn", "enc_dl", payload.employmentStatus, payload.employerName, payload.monthlyIncome]
        );
        console.log("Success");
    } catch (e) {
        console.error("DB Error:", e.message);
    }
    process.exit(0);
})();
