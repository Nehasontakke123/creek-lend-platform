import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="glass-card rounded-none border-b-0 border-l-0 border-r-0 mt-32 py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h2 className="text-xl font-black bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-teal-500 mb-4">
            Creek Lend
          </h2>
          <p className="text-sm text-gray-500 max-w-xs">
            Direct personal loans with fast decisions and fair terms. Secure financing for your next step in life.
          </p>
        </div>
        
        <div className="flex flex-col space-y-3">
          <h3 className="font-semibold text-gray-900 dark:text-gray-100">About</h3>
          <Link href="/how-it-works" className="text-sm text-gray-500 hover:text-blue-500">How It Works</Link>
          <Link href="/rates-fees" className="text-sm text-gray-500 hover:text-blue-500">Rates & Fees</Link>
          <Link href="/faq" className="text-sm text-gray-500 hover:text-blue-500">FAQ</Link>
        </div>
        
        <div className="flex flex-col space-y-3">
          <h3 className="font-semibold text-gray-900 dark:text-gray-100">Legal</h3>
          <Link href="/privacy-policy" className="text-sm text-gray-500 hover:text-blue-500">Privacy Policy</Link>
          <Link href="/terms-of-service" className="text-sm text-gray-500 hover:text-blue-500">Terms of Service</Link>
          <Link href="/fair-lending" className="text-sm text-gray-500 hover:text-blue-500">Fair Lending Statement</Link>
          <Link href="/disclosures" className="text-sm text-gray-500 hover:text-blue-500">Direct Lender Disclosure</Link>
        </div>
        
        <div className="flex flex-col space-y-3">
          <h3 className="font-semibold text-gray-900 dark:text-gray-100">Contact</h3>
          <Link href="/contact" className="text-sm text-gray-500 hover:text-blue-500">Contact Us</Link>
          <p className="text-sm text-gray-500 leading-relaxed">
            Support: 1-800-123-4567<br/>
            help@creeklend.com
          </p>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-[var(--border)] text-sm text-center text-gray-500">
        &copy; {new Date().getFullYear()} Creek Lend. All rights reserved.
      </div>
    </footer>
  );
}
