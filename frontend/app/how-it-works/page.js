export default function HowItWorks() {
  const steps = [
    { title: "Apply Online", desc: "Fill out our brief online application form in just 5 minutes." },
    { title: "Get Approved", desc: "Our algorithm reviews your application instantly. Most applicants receive a decision in seconds." },
    { title: "Receive Funds", desc: "Once approved, your funds can be deposited into your bank account securely by the next business day." },
    { title: "Repay Over Time", desc: "Make fixed monthly payments according to your chosen schedule with no hidden fees." }
  ];

  return (
    <div className="min-h-screen py-20 px-4 max-w-4xl mx-auto">
      <div className="glass-card p-10">
        <h1 className="text-4xl font-extrabold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-teal-500">How It Works</h1>
        <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-blue-500 before:to-transparent">
          {steps.map((step, i) => (
            <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-blue-100 dark:bg-blue-900 group-[.is-active]:bg-blue-600 text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                <span className="font-bold">{i + 1}</span>
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-card p-6">
                 <h3 className="font-bold text-lg mb-2">{step.title}</h3>
                 <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
