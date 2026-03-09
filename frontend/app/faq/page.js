export default function FAQ() {
  const faqs = [
    { q: "How fast can I get my loan?", a: "Once approved, funds can be deposited into your bank account as soon as the next business day." },
    { q: "Are there any prepayment penalties?", a: "No! You can pay off your loan early at any time without any additional fees or penalties." },
    { q: "How is my data secured?", a: "We use 256-bit AES bank-level encryption to secure your personal data. We will never sell your personal information." },
    { q: "What credit score do I need?", a: "While good credit helps get the best rates, we consider various factors including income and employment history." }
  ];

  return (
    <div className="min-h-screen py-20 px-4 max-w-4xl mx-auto">
      {/* FAQ Schema Markup for SEO */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqs.map(faq => ({
          "@type": "Question",
          "name": faq.q,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.a
          }
        }))
      })}} />
      
      <div className="glass-card p-10">
        <h1 className="text-4xl font-extrabold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-teal-500">Frequently Asked Questions</h1>
        <div className="space-y-6">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-[var(--border)] pb-6 last:border-0">
              <h3 className="text-xl font-bold mb-3">{faq.q}</h3>
              <p className="text-gray-500 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
