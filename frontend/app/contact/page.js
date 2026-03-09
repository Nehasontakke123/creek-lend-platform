export default function Contact() {
  return (
    <div className="min-h-screen py-20 px-4 max-w-3xl mx-auto">
      <div className="glass-card p-10">
        <h1 className="text-4xl font-extrabold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-teal-500">Contact Us</h1>
        <form className="space-y-6">
          <div>
            <label className="block text-sm font-semibold mb-2">Name</label>
            <input className="glass-input w-full" placeholder="Your Name" />
          </div>
          <div>
             <label className="block text-sm font-semibold mb-2">Email</label>
             <input className="glass-input w-full" type="email" placeholder="Your Email" />
          </div>
          <div>
             <label className="block text-sm font-semibold mb-2">Message</label>
             <textarea className="glass-input w-full h-32" placeholder="How can we help?"></textarea>
          </div>
          <button className="btn-primary w-full" type="button">Send Message</button>
        </form>
        
        <div className="mt-12 pt-8 border-t border-[var(--border)] text-center space-y-2 text-gray-500">
           <p><strong>Support Email:</strong> support@creeklend.com</p>
           <p><strong>Phone:</strong> 1-800-CREEK-LEND</p>
           <p><strong>HQ:</strong> 123 Lending Way, Suite 100, FinTech City, NY 10001</p>
        </div>
    </div>
    </div>
  );
}
