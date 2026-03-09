"use client";

import { motion } from 'framer-motion';

export default function RatesFees() {
  return (
    <div className="min-h-screen py-20 px-4 max-w-4xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-10">
        <h1 className="text-4xl font-extrabold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-teal-500">Rates & Fees</h1>
        <p className="text-lg text-gray-500 mb-6">At Creek Lend, we believe in complete transparency. No hidden fees, no pre-payment penalties.</p>
        
        <div className="space-y-6">
          <div className="p-6 bg-gray-50 dark:bg-slate-800 rounded-xl border border-[var(--border)]">
            <h2 className="text-xl font-bold mb-2">Fixed APR Range</h2>
            <p className="text-3xl font-black text-teal-600 dark:text-teal-400">5.99% - 29.99%</p>
            <p className="text-sm mt-2 text-gray-500">Your actual rate is based on your credit score, loan term, and credit history.</p>
          </div>
          
          <div className="p-6 bg-gray-50 dark:bg-slate-800 rounded-xl border border-[var(--border)]">
            <h2 className="text-xl font-bold mb-2">Origination Fee</h2>
            <p className="text-3xl font-black text-blue-600 dark:text-blue-400">0% - 6%</p>
            <p className="text-sm mt-2 text-gray-500">This fee is deducted from the loan proceeds before they are deposited to your account.</p>
          </div>
          
          <div className="p-6 bg-gray-50 dark:bg-slate-800 rounded-xl border border-[var(--border)]">
            <h2 className="text-xl font-bold mb-2">Late Payment Fee</h2>
            <p className="text-3xl font-black text-purple-600 dark:text-purple-400">$15</p>
            <p className="text-sm mt-2 text-gray-500">Applied if payment is not received within 15 days of the due date.</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
