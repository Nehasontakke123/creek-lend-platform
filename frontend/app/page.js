"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, Zap, DollarSign } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto flex flex-col items-center justify-center text-center pb-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8">
            Personal Loans <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-teal-500">
              Made Simple.
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-500 mb-12 max-w-3xl mx-auto leading-relaxed">
            Get the financial freedom you deserve with fair terms, lower rates, and a decision in seconds. 
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/apply" className="btn-primary flex items-center justify-center gap-2 text-lg px-8 py-4">
              Check Your Rate <ArrowRight size={20} />
            </Link>
            <Link href="/how-it-works" className="btn-secondary text-lg px-8 py-4">
              How It Works
            </Link>
          </div>
          
          {/* Trust Badges */}
          <div className="mt-16 pt-10 border-t border-[var(--border)] max-w-md mx-auto flex items-center justify-center gap-8 text-sm font-semibold text-gray-400">
            <div className="flex items-center gap-2"><ShieldCheck size={20} className="text-teal-500" /> Bank-level Security</div>
            <div className="flex items-center gap-2"><Zap size={20} className="text-yellow-500" /> Instant Decisions</div>
          </div>
        </motion.div>
      </section>

      {/* Features Cards */}
      <section className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 pb-32">
        <motion.div 
          className="glass-card p-10 flex flex-col items-center text-center"
          whileHover={{ y: -10 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          <div className="h-16 w-16 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center mb-6">
            <DollarSign size={32} className="text-blue-600 dark:text-blue-400" />
          </div>
          <h3 className="text-2xl font-bold mb-4">Low Fixed Rates</h3>
          <p className="text-gray-500">Benefit from rates standard credit cards can't match. Clear, upfront, and fixed.</p>
        </motion.div>

        <motion.div 
          className="glass-card p-10 flex flex-col items-center text-center bg-gradient-to-br from-[var(--card)] to-teal-50 dark:to-teal-900/10"
          whileHover={{ y: -10 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          <div className="h-16 w-16 bg-teal-100 dark:bg-teal-900/30 rounded-2xl flex items-center justify-center mb-6">
            <ShieldCheck size={32} className="text-teal-600 dark:text-teal-400" />
          </div>
          <h3 className="text-2xl font-bold mb-4">No Hidden Fees</h3>
          <p className="text-gray-500">We don't do pre-payment penalties or hidden charges. You see exactly what you pay.</p>
        </motion.div>

        <motion.div 
          className="glass-card p-10 flex flex-col items-center text-center"
          whileHover={{ y: -10 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          <div className="h-16 w-16 bg-purple-100 dark:bg-purple-900/30 rounded-2xl flex items-center justify-center mb-6">
            <Zap size={32} className="text-purple-600 dark:text-purple-400" />
          </div>
          <h3 className="text-2xl font-bold mb-4">Fast Funding</h3>
          <p className="text-gray-500">Once approved, the money could be in your designated bank account by the next business day.</p>
        </motion.div>
      </section>

      {/* Calculator Section Mockup */}
      <section className="max-w-4xl mx-auto glass-card p-12">
        <h2 className="text-4xl font-extrabold mb-6 text-center">Calculate Your Payment</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div>
              <label className="block text-sm font-semibold mb-2">Loan Amount: $15,000</label>
              <input type="range" className="w-full accent-blue-600" min="1000" max="50000" defaultValue="15000" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Term: 36 Months</label>
              <input type="range" className="w-full accent-teal-500" min="12" max="60" defaultValue="36" />
            </div>
          </div>
          <div className="bg-gradient-to-r from-blue-600 to-teal-500 p-8 rounded-2xl text-white text-center shadow-lg">
            <p className="text-lg font-medium opacity-90 mb-2">Estimated Monthly Payment</p>
            <p className="text-5xl font-black mb-4">$455</p>
            <p className="text-sm opacity-80 mb-6">Estimated APR: 5.99%</p>
            <Link href="/apply" className="block w-full bg-white text-blue-600 font-bold py-3 rounded-full hover:shadow-xl transition-all">
              Apply Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
