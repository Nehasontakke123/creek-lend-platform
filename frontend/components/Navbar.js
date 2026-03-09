"use client";

import Link from 'next/link';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 glass-card rounded-none border-t-0 border-l-0 border-r-0 backdrop-blur-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-500 hover:to-teal-400 transition-all">
              Creek Lend
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/how-it-works" className="text-sm font-medium hover:text-blue-500 transition-colors">How It Works</Link>
            <Link href="/rates-fees" className="text-sm font-medium hover:text-blue-500 transition-colors">Rates & Fees</Link>
            <Link href="/faq" className="text-sm font-medium hover:text-blue-500 transition-colors">FAQ</Link>
            <Link href="/apply" className="btn-primary py-2 px-5 text-sm">
              Apply Now
            </Link>
          </div>
          
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-500 hover:text-gray-900 focus:outline-none">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-[var(--border)] glass-card rounded-none border-b-0"
          >
            <div className="px-4 pt-2 pb-6 space-y-1 sm:px-3 flex flex-col">
              <Link href="/how-it-works" className="block px-3 py-3 rounded-md text-base font-medium hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors">How It Works</Link>
              <Link href="/rates-fees" className="block px-3 py-3 rounded-md text-base font-medium hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors">Rates & Fees</Link>
              <Link href="/faq" className="block px-3 py-3 rounded-md text-base font-medium hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors">FAQ</Link>
              <Link href="/apply" className="btn-primary mt-4 inline-block text-center mx-3">Apply Now</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
