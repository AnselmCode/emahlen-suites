import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { siteConfig } from '../data/mockData.js';
import { SafeImage } from './SafeImage.js';

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Close menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Rooms', path: '/rooms' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Fixed Header: Retains exact position always, no matter where the visitor scrolls */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#02131A] border-b border-[#50411E]/80 shadow-lg">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 sm:h-24">
            {/* Logo + Wordmark */}
            <Link
              to="/"
              className="flex items-center gap-2 sm:gap-4 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-xl p-1 min-w-0"
              aria-label="Emahlen Suites - Home"
            >
              {/* Nav Logo Crest */}
              <div className="relative w-10 h-10 sm:w-16 sm:h-16 md:w-[68px] md:h-[68px] rounded-full overflow-hidden border-2 sm:border-[2.5px] border-[#D4AF37] shadow-lg shadow-[#D4AF37]/25 group-hover:scale-105 group-hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all duration-300 shrink-0 bg-black">
                <SafeImage
                  src={siteConfig.logoUrl}
                  alt="Emahlen Suites Crest"
                  width="68"
                  height="68"
                  style={{ imageRendering: '-webkit-optimize-contrast' }}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Business Name and Reduced Subtitle that never exceeds Emahlen Suites */}
              <div className="flex flex-col justify-center min-w-0">
                <span className="font-serif text-[15px] sm:text-2xl md:text-[26px] font-semibold tracking-normal text-[#F5F1E6] group-hover:text-[#D4AF37] transition-colors leading-tight whitespace-nowrap">
                  {siteConfig.name}
                </span>
                <span className="text-[7px] sm:text-[10px] uppercase tracking-wider text-[#D4AF37] font-medium mt-0.5 whitespace-nowrap block max-w-full overflow-hidden text-ellipsis leading-tight">
                  Awka · Anambra State
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-8" aria-label="Main Navigation">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-medium tracking-wide transition-colors relative py-1 focus:outline-none focus-visible:text-[#D4AF37] ${
                    isActive(link.path)
                      ? 'text-[#D4AF37]'
                      : 'text-[#F5F1E6]/90 hover:text-[#D4AF37]'
                  }`}
                >
                  {link.name}
                  {isActive(link.path) && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#D4AF37] rounded-full" />
                  )}
                </Link>
              ))}
            </nav>

            {/* Desktop Right CTA: Direct phone inquiries & Book Now button */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href={`tel:${siteConfig.phones[0].replace(/\s+/g, '')}`}
                className="min-h-11 text-xs text-[#F5F1E6]/85 hover:text-[#D4AF37] flex items-center gap-1.5 transition-colors bg-[#04202B] px-3.5 py-2 rounded-lg border border-[#50411E]"
                title="Call Front Desk"
              >
                <Phone className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                <span>{siteConfig.phones[0]}</span>
              </a>
              <Link
                to="/book"
                className="btn-gold-shine min-h-11 bg-[#D4AF37] hover:bg-[#C59B27] active:bg-[#AA821C] text-[#02131A] font-bold text-xs uppercase tracking-wider px-4 py-2 rounded-lg shadow-md shadow-[#D4AF37]/20 transition-all flex items-center justify-center cursor-pointer"
              >
                Book Now
              </Link>
            </div>

            {/* Mobile Controls: Small "Book Now" button beside hamburger, hidden when menu is open */}
            <div className="flex items-center gap-2 lg:hidden shrink-0">
              {!mobileMenuOpen && (
                <Link
                  to="/book"
                  className="btn-gold-shine min-h-11 bg-[#D4AF37] hover:bg-[#C59B27] active:bg-[#AA821C] text-[#02131A] font-bold text-[11px] sm:text-xs uppercase tracking-wider px-2.5 sm:px-3 py-2 rounded-lg shadow-md shadow-[#D4AF37]/20 transition-all flex items-center justify-center shrink-0 cursor-pointer"
                >
                  Book Now
                </Link>
              )}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="min-w-11 min-h-11 flex items-center justify-center rounded-lg text-[#F5F1E6] hover:text-[#D4AF37] hover:bg-[#04202B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] shrink-0 cursor-pointer"
                aria-expanded={mobileMenuOpen}
                aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
              >
                {mobileMenuOpen ? (
                  <X className="w-7 h-7 text-[#D4AF37]" aria-hidden="true" />
                ) : (
                  <Menu className="w-7 h-7 text-[#F5F1E6]" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu: Positions directly under the fixed header wherever user is scrolled */}
        {mobileMenuOpen && (
          <div
            className="lg:hidden fixed top-20 sm:top-24 left-0 right-0 bottom-0 z-50 bg-[#02131A]/98 backdrop-blur-xl border-t border-[#50411E] px-4 py-5 overflow-y-auto flex flex-col justify-between shadow-2xl animate-in fade-in duration-150"
          >
            {/* Hotel Logo Header on Menu */}
            <div className="flex items-center gap-3.5 pb-4 mb-3 border-b border-[#50411E]/70 px-2">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#D4AF37] shadow-md shadow-[#D4AF37]/25 shrink-0 bg-black">
                <SafeImage
                  src={siteConfig.logoUrl}
                  alt="Emahlen Suites Logo"
                  width="48"
                  height="48"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-lg font-bold text-[#F5F1E6] leading-tight">
                  {siteConfig.name}
                </span>
                <span className="text-[10px] uppercase tracking-wider text-[#D4AF37] font-medium mt-0.5">
                  Awka · Anambra State
                </span>
              </div>
            </div>

            <nav className="flex flex-col space-y-2" aria-label="Mobile Navigation">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-3.5 rounded-xl text-base font-medium transition-colors flex items-center justify-between ${
                    isActive(link.path)
                      ? 'bg-[#04202B] text-[#D4AF37] font-semibold border-l-4 border-[#D4AF37]'
                      : 'text-[#F5F1E6] hover:bg-[#04202B] hover:text-[#D4AF37]'
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive(link.path) && (
                    <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
                  )}
                </Link>
              ))}

              {/* Book Now button directly below the Contact link as instructed */}
              <div className="pt-2.5">
                <Link
                  to="/book"
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn-gold-shine w-full bg-[#D4AF37] hover:bg-[#C59B27] active:bg-[#AA821C] text-[#02131A] font-bold text-center uppercase tracking-wider text-sm py-3.5 rounded-xl shadow-xl shadow-[#D4AF37]/25 flex items-center justify-center gap-2 cursor-pointer transition-all"
                >
                  <span>Book Now</span>
                </Link>
              </div>
            </nav>

            <div className="pt-6 border-t border-[#50411E]/70 mt-6 pb-4 flex flex-col gap-3">
              <div className="text-xs text-[#F5F1E6]/75 px-1">
                <span className="text-[#D4AF37] font-semibold uppercase tracking-wider block mb-1">
                  Front Desk & Concierge:
                </span>
                <a
                  href={`tel:${siteConfig.phones[0].replace(/\s+/g, '')}`}
                  className="hover:text-[#D4AF37] transition-colors block text-sm font-medium"
                >
                  {siteConfig.phones[0]}
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Spacer to prevent page content from being hidden behind the fixed header */}
      <div className="h-20 sm:h-24 w-full shrink-0" aria-hidden="true" />
    </>
  );
};
