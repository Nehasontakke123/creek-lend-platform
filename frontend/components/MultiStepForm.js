"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import { useSearchParams } from 'next/navigation';

export default function MultiStepForm() {
  const [step, setStep] = useState(1);
  const searchParams = useSearchParams();
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', phoneNumber: '',
    dob: '', address: '', country: '', stateProvince: '',
    ssn: '', driverLicense: '',
    employmentStatus: '', employerName: '', monthlyIncome: '',
    bankName: '', accountNumber: '', routingNumber: '',
    utm_source: searchParams.get('utm_source') || '',
    utm_medium: searchParams.get('utm_medium') || '',
    utm_campaign: searchParams.get('utm_campaign') || '',
  });

  const [loadingBank, setLoadingBank] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleNext = (e) => {
    e.preventDefault();
    setStep((s) => s + 1);
  };

  const handlePrev = (e) => {
    e.preventDefault();
    setStep((s) => s - 1);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Routing number lookup
  useEffect(() => {
    const fetchBank = async () => {
      if (formData.routingNumber.length >= 9) {
        setLoadingBank(true);
        try {
          // Adjust API url as necessary for remote backend
          const res = await axios.get(`http://localhost:5000/api/banks/lookup?routingNumber=${formData.routingNumber}`);
          if (res.data.bankName) {
            setFormData(prev => ({ ...prev, bankName: res.data.bankName }));
          }
        } catch (err) {
          console.error("Failed to fetch bank");
        }
        setLoadingBank(false);
      }
    };
    const debounce = setTimeout(fetchBank, 800);
    return () => clearTimeout(debounce);
  }, [formData.routingNumber]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');
    try {
      await axios.post('http://localhost:5000/api/loans/apply', formData);
      setSuccess(true);
    } catch (err) {
      if (err.response?.data?.errors) {
        setErrorMsg(err.response.data.errors.map(e => e.msg).join(', '));
      } else {
        setErrorMsg(err.response?.data?.error || 'Failed to submit application.');
      }
    }
    setSubmitting(false);
  };

  if (success) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
        <div className="h-20 w-20 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-6 text-teal-600">
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
        </div>
        <h2 className="text-3xl font-bold mb-4">Application Submitted!</h2>
        <p className="text-gray-500 mb-8">We will review your application and get back to you shortly.</p>
        <button onClick={() => window.location.href = '/'} className="btn-primary">Return Home</button>
      </motion.div>
    );
  }

  const animationProps = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
    transition: { duration: 0.3 }
  };

  return (
    <form onSubmit={step === 5 ? handleSubmit : handleNext} className="mt-4">
      {/* Progress Bar */}
      <div className="flex justify-between items-center mb-10 w-full bg-gray-200 dark:bg-gray-800 h-2 rounded-full overflow-hidden">
         <div className="h-full bg-gradient-to-r from-blue-600 to-teal-500 transition-all duration-300" style={{ width: `${(step / 5) * 100}%` }}></div>
      </div>
      
      <p className="text-sm font-semibold text-gray-400 mb-6 uppercase tracking-wider">Step {step} of 5</p>

      {errorMsg && <div className="mb-4 p-4 text-red-600 bg-red-100 rounded-lg">{errorMsg}</div>}

      <div className="min-h-[250px]">
        {step === 1 && (
          <motion.div {...animationProps} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-1">First Name</label>
              <input required name="firstName" value={formData.firstName} onChange={handleChange} className="glass-input w-full" placeholder="John" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Last Name</label>
              <input required name="lastName" value={formData.lastName} onChange={handleChange} className="glass-input w-full" placeholder="Doe" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input required type="email" name="email" value={formData.email} onChange={handleChange} className="glass-input w-full" placeholder="john@example.com" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Phone Number</label>
              <input required type="tel" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} className="glass-input w-full" placeholder="(555) 555-5555" />
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div {...animationProps} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-1">Date of Birth</label>
              <input required type="date" name="dob" value={formData.dob} onChange={handleChange} className="glass-input w-full" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Address</label>
              <input required name="address" value={formData.address} onChange={handleChange} className="glass-input w-full" placeholder="123 Main St" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Country</label>
              <select required name="country" value={formData.country} onChange={handleChange} className="glass-input w-full bg-[var(--card)] text-black dark:text-white">
                <option value="">Select...</option>
                <option value="US">United States</option>
                <option value="CA">Canada</option>
                <option value="IN">India</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">State / Province</label>
              <input required name="stateProvince" value={formData.stateProvince} onChange={handleChange} className="glass-input w-full" placeholder="California" />
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div {...animationProps} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-1">SSN / National ID</label>
              <input required type="password" name="ssn" value={formData.ssn} onChange={handleChange} className="glass-input w-full" placeholder="XXX-XX-XXXX" />
              <p className="text-xs text-gray-400 mt-2">Securely encrypted with AES-256 bank-level security.</p>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Driver License Number</label>
              <input required name="driverLicense" value={formData.driverLicense} onChange={handleChange} className="glass-input w-full" placeholder="D1234567" />
            </div>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div {...animationProps} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-1">Employment Status</label>
              <select required name="employmentStatus" value={formData.employmentStatus} onChange={handleChange} className="glass-input w-full bg-[var(--card)] text-black dark:text-white">
                <option value="">Select...</option>
                <option value="Employed">Employed Full-Time</option>
                <option value="PartTime">Employed Part-Time</option>
                <option value="SelfEmployed">Self-Employed</option>
                <option value="Unemployed">Unemployed</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Employer Name</label>
              <input required name="employerName" value={formData.employerName} onChange={handleChange} className="glass-input w-full" placeholder="Acme Inc." />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Monthly Income (USD)</label>
              <input required type="number" name="monthlyIncome" value={formData.monthlyIncome} onChange={handleChange} className="glass-input w-full" placeholder="5000" />
            </div>
          </motion.div>
        )}

        {step === 5 && (
          <motion.div {...animationProps} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-1">Routing Number</label>
              <input required name="routingNumber" value={formData.routingNumber} onChange={handleChange} maxLength="9" className="glass-input w-full" placeholder="000000000" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Bank Name</label>
              <input required name="bankName" value={formData.bankName} readOnly className="glass-input w-full opacity-70 cursor-not-allowed" placeholder="Auto-filled via routing number" />
              {loadingBank && <p className="text-xs text-blue-500 mt-1">Looking up bank...</p>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Account Number</label>
              <input required type="password" name="accountNumber" value={formData.accountNumber} onChange={handleChange} className="glass-input w-full" placeholder="Your Bank Account Number" />
            </div>
            <p className="text-xs text-gray-500 pt-4">By submitting, you agree to our terms and conditions, authorizing us to review your financial and credit information.</p>
          </motion.div>
        )}
      </div>

      <div className="flex justify-between items-center mt-8 pt-8 border-t border-[var(--border)]">
        {step > 1 ? (
          <button type="button" onClick={handlePrev} className="btn-secondary">Back</button>
        ) : <div></div>}
        
        <button type="submit" disabled={submitting} className="btn-primary">
          {submitting ? 'Processing...' : (step === 5 ? 'Submit Application' : 'Next Step')}
        </button>
      </div>
    </form>
  );
}
