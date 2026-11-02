import React from 'react';
import { Link } from 'react-router-dom';
import { LogOut, ExternalLink, Shield } from 'lucide-react';
import { siteConfig } from '../data/mockData.js';
import { SafeImage } from './SafeImage.js';

interface AdminFooterProps {
  onLogout?: () => void;
  showLogout?: boolean;
}

export const AdminFooter: React.FC<AdminFooterProps> = ({ onLogout, showLogout = true }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#02131A] border-t-2 border-[#D4AF37]/50 text-[#F5F1E6] pt-10 pb-8 relative overflow-hidden mt-auto">
      {/* Subtle top gold glow line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 max-w-4xl h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Centered Brand Emblem & Logo */}
        <div className="flex flex-col items-center">
          <Link
            to="/"
            className="flex flex-col items-center group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-2xl p-2"
            aria-label="Emahlen Suites"
          >
            {/* Crest Badge */}
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-[#D4AF37] bg-black mb-3 shadow-xl shadow-[#D4AF37]/20 ring-2 ring-[#50411E]/40 group-hover:scale-105 transition-all duration-300">
              <SafeImage
                src={siteConfig.logoUrl}
                alt="Emahlen Suites Crest"
                width="96"
                height="96"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-serif text-2xl sm:text-3xl font-semibold tracking-wide text-[#F5F1E6] group-hover:text-[#D4AF37] transition-colors leading-tight">
              {siteConfig.name}
            </span>
            <span className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-medium mt-1">
              Awka · Anambra State · Nigeria
            </span>
          </Link>

          {/* Replaced "Book Now" with "Log out" button as explicitly requested */}
          {showLogout && onLogout && (
            <div className="mt-5">
              <button
                type="button"
                onClick={onLogout}
                className="min-h-11 bg-red-950/70 hover:bg-red-900 border border-red-700/80 text-red-200 hover:text-white font-semibold text-xs sm:text-sm px-8 py-3 rounded-xl shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-all"
                title="Log out of Admin Portal"
              >
                <LogOut className="w-4 h-4 text-red-300" />
                <span>Log out</span>
              </button>
            </div>
          )}

          {/* Direct link to public website */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-[#F5F1E6]/70 text-center">
            <Link
              to="/"
              className="min-h-11 hover:text-[#D4AF37] transition-colors inline-flex items-center gap-1.5"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>View Public Website</span>
            </Link>
            <span className="text-[#50411E]">•</span>
            <span className="text-[#D4AF37] flex items-center gap-1">
              <Shield className="w-3.5 h-3.5" />
              <span>Authorized Personnel Only</span>
            </span>
          </div>

          {/* Centered gold divider ornament */}
          <div className="flex items-center justify-center gap-3 my-6" aria-hidden="true">
            <span className="w-16 h-px bg-gradient-to-r from-transparent to-[#D4AF37]/60" />
            <span className="w-1.5 h-1.5 rotate-45 bg-[#D4AF37]" />
            <span className="w-16 h-px bg-gradient-to-l from-transparent to-[#D4AF37]/60" />
          </div>

          {/* Clean Admin Copyright - completely without the public hotel marketing columns */}
          <p className="text-xs text-[#F5F1E6]/60">
            &copy; {currentYear} {siteConfig.name}. Awka, Anambra State, Nigeria. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
