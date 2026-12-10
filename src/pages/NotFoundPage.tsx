import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, BedDouble, Home } from 'lucide-react';
import { SEO } from '../components/SEO.js';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="bg-[#02131A] text-[#F5F1E6] min-h-[70vh] flex items-center justify-center px-4 py-20">
      <SEO
        title="Page Not Found"
        description="The page you are looking for could not be found at Emahlen Suites, Awka."
        noindex
      />

      <div className="max-w-xl w-full text-center bg-[#04202B] border-2 border-[#D4AF37]/60 rounded-2xl p-8 sm:p-12 shadow-2xl">
        <div className="w-20 h-20 rounded-full bg-[#02131A] border-2 border-[#D4AF37] text-[#D4AF37] flex items-center justify-center mx-auto mb-5 shadow-lg shadow-[#D4AF37]/20">
          <span className="font-serif text-3xl font-bold">404</span>
        </div>

        <p className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-semibold mb-3">
          Emahlen Suites · Awka
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#F5F1E6] mb-4">
          This Page Is Not Available
        </h1>
        <p className="text-sm sm:text-base text-[#F5F1E6]/75 font-light leading-relaxed mb-8">
          The link may have changed or the page may no longer exist. Return to the homepage or continue to our rooms and suites.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="btn-gold-shine w-full sm:w-auto bg-[#D4AF37] hover:bg-[#C59B27] active:bg-[#AA821C] text-[#02131A] font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl shadow-lg shadow-[#D4AF37]/25 flex items-center justify-center gap-2 transition-all"
          >
            <Home className="w-4 h-4" />
            <span>Return Home</span>
          </Link>
          <Link
            to="/rooms"
            className="w-full sm:w-auto border border-[#D4AF37]/50 hover:border-[#D4AF37] text-[#F5F1E6] hover:text-[#D4AF37] text-xs font-semibold uppercase tracking-wider px-6 py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all"
          >
            <BedDouble className="w-4 h-4" />
            <span>View Rooms</span>
          </Link>
        </div>

        <Link
          to="/book"
          className="inline-flex items-center gap-1.5 mt-6 text-xs text-[#D4AF37]/80 hover:text-[#D4AF37] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Go to Reservation Portal</span>
        </Link>
      </div>
    </div>
  );
};
