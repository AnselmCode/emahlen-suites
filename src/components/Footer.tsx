import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram, Facebook } from 'lucide-react';
import { siteConfig } from '../data/mockData.js';
import { SafeImage } from './SafeImage.js';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#02131A] border-t-2 border-[#D4AF37]/70 text-[#F5F1E6] pt-16 pb-12 relative overflow-hidden">
      {/* Subtle top gold glow line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 max-w-4xl h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Brand Emblem & Prominent Large Logo above columns */}
        <div className="flex flex-col items-center text-center mb-14 pb-12 border-b border-[#50411E]/70">
          <Link
            to="/"
            className="flex flex-col items-center group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-2xl p-2"
            aria-label="Emahlen Suites - Return to Homepage"
          >
            {/* Enlarged Grand Gold Crest Badge */}
            <div className="w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-full overflow-hidden border-[3px] border-[#D4AF37] bg-black mb-5 shadow-2xl shadow-[#D4AF37]/25 ring-4 ring-[#50411E]/40 group-hover:scale-105 group-hover:shadow-[0_0_30px_rgba(212,175,55,0.35)] transition-all duration-300">
              <SafeImage
                src={siteConfig.logoUrl}
                alt="Emahlen Suites Crest"
                width="160"
                height="160"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-serif text-3xl sm:text-4xl font-semibold tracking-wide text-[#F5F1E6] group-hover:text-[#D4AF37] transition-colors leading-tight">
              {siteConfig.name}
            </span>
            <span className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37] font-medium mt-1.5">
              Awka · Anambra State · Nigeria
            </span>
          </Link>

          {/* Prominent Footer Book Now CTA as instructed */}
          <div className="mt-5">
            <Link
              to="/book"
              className="btn-gold-shine bg-[#D4AF37] hover:bg-[#C59B27] active:bg-[#AA821C] text-[#02131A] font-semibold text-sm sm:text-base px-8 py-3 rounded-xl shadow-xl shadow-[#D4AF37]/25 inline-flex items-center gap-2.5 transition-all cursor-pointer"
            >
              <span>Book Now</span>
            </Link>
          </div>

          {/* Centered gold ornament */}
          <div className="flex items-center justify-center gap-3 mt-6" aria-hidden="true">
            <span className="w-16 h-px bg-gradient-to-r from-transparent to-[#D4AF37]/60" />
            <span className="w-1.5 h-1.5 rotate-45 bg-[#D4AF37]" />
            <span className="w-16 h-px bg-gradient-to-l from-transparent to-[#D4AF37]/60" />
          </div>
        </div>

        {/* Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-[#50411E]/70">
          {/* Brand & Introduction - 4 cols */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <h3 className="font-serif text-base font-medium text-[#D4AF37] tracking-wider uppercase text-xs mb-4">
                About the Hotel
              </h3>
              <p className="text-sm text-[#F5F1E6]/80 leading-relaxed font-light mb-6">
                Emahlen Suites represents the zenith of quiet luxury and authentic Igbo warmth in Awka. Perfectly situated off Kwata Junction along the Enugu-Onitsha Expressway for discerning executives and travelers.
              </p>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-lg bg-[#04202B] border border-[#50411E] hover:border-[#D4AF37] hover:text-[#D4AF37] text-[#F5F1E6] flex items-center justify-center transition-colors"
                aria-label="Follow Emahlen Suites on Instagram"
              >
                <Instagram className="w-5 h-5" aria-hidden="true" />
              </a>

              <a
                href={siteConfig.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-lg bg-[#04202B] border border-[#50411E] hover:border-[#D4AF37] hover:text-[#D4AF37] text-[#F5F1E6] flex items-center justify-center transition-colors"
                aria-label="Follow Emahlen Suites on Facebook"
              >
                <Facebook className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Navigation - 2 cols */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-base font-medium text-[#D4AF37] tracking-wider uppercase text-xs mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F5F1E6]/85 font-light">
              <li>
                <Link to="/" className="hover:text-[#D4AF37] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/rooms" className="hover:text-[#D4AF37] transition-colors">
                  Rooms
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#D4AF37] transition-colors">
                  Hotel Services
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-[#D4AF37] transition-colors">
                  Photo Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#D4AF37] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Room Categories - 2 cols */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-base font-medium text-[#D4AF37] tracking-wider uppercase text-xs mb-4">
              Accommodations
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F5F1E6]/85 font-light">
              <li>
                <Link to="/rooms/apartment" className="hover:text-[#D4AF37] transition-colors">
                  Luxury Apartment
                </Link>
              </li>
              <li>
                <Link to="/rooms/double-suite" className="hover:text-[#D4AF37] transition-colors">
                  Double Suite
                </Link>
              </li>
              <li>
                <Link to="/rooms/mini-suite" className="hover:text-[#D4AF37] transition-colors">
                  Mini Suite
                </Link>
              </li>
              <li>
                <Link to="/rooms/deluxe-room" className="hover:text-[#D4AF37] transition-colors">
                  Deluxe Room
                </Link>
              </li>
              <li>
                <Link to="/rooms/premium-room" className="hover:text-[#D4AF37] transition-colors">
                  Premium Room
                </Link>
              </li>
              <li>
                <Link to="/rooms/standard-room" className="hover:text-[#D4AF37] transition-colors">
                  Standard Room
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details - 4 cols */}
          <div className="lg:col-span-4">
            <h3 className="font-serif text-base font-medium text-[#D4AF37] tracking-wider uppercase text-xs mb-4">
              Direct Hotel Inquiries
            </h3>
            <ul className="space-y-3.5 text-sm text-[#F5F1E6]/85 font-light">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
                <span className="leading-relaxed">
                  {siteConfig.address}
                </span>
              </li>

              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col space-y-1">
                  {siteConfig.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s+/g, '')}`}
                      className="hover:text-[#D4AF37] transition-colors"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </li>

              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#D4AF37] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar with Copyright - Centralized on mobile view */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F5F1E6]/70">
          <div className="text-center sm:text-left w-full sm:w-auto leading-relaxed">
            <span>© {currentYear} {siteConfig.name}. All rights reserved. Awka, Anambra State, Nigeria.</span>
            <Link
              to="/admin/login"
              className="ml-2 inline-flex items-center min-h-11 py-2 text-[#D4AF37]/60 hover:text-[#D4AF37] transition-colors underline decoration-[#50411E] text-[11px]"
              title="Hotel Staff Login & Admin Management Console"
            >
              Staff Login
            </Link>
          </div>

          <div className="text-[11px] text-[#D4AF37]/80 uppercase tracking-widest font-medium text-center sm:text-right w-full sm:w-auto">
            Royal Splendor & Unmatched Hospitality
          </div>
        </div>
      </div>
    </footer>
  );
};
