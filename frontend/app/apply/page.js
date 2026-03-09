"use client";

import MultiStepForm from '../../components/MultiStepForm';

export default function Apply() {
  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto flex items-center justify-center">
      <div className="w-full glass-card p-4 sm:p-8 md:p-12">
        <h1 className="text-3xl font-extrabold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-teal-500">
          Loan Application
        </h1>
        <MultiStepForm />
      </div>
    </div>
  );
}
