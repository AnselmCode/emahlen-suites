import React, { useState, useEffect } from 'react';
import { getStoredRooms } from '../services/adminStore.js';
import { RoomCard, RoomData } from '../components/RoomCard.js';
import { SectionHeading } from '../components/SectionHeading.js';
import { SEO } from '../components/SEO.js';
import { Filter, Sparkles, CheckCircle2 } from 'lucide-react';

export const RoomsPage: React.FC = () => {
  const [roomsList, setRoomsList] = useState<RoomData[]>(() => getStoredRooms());
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('featured');

  useEffect(() => {
    const handleRoomsUpdate = () => {
      setRoomsList(getStoredRooms());
    };
    window.addEventListener('emahlen_rooms_updated', handleRoomsUpdate);
    return () => window.removeEventListener('emahlen_rooms_updated', handleRoomsUpdate);
  }, []);

  const categories = ['All', 'Luxury', 'Business', 'Budget'];

  const filteredRooms = roomsList.filter((room) => {
    if (selectedCategory === 'All') return true;
    return room.category.toLowerCase() === selectedCategory.toLowerCase();
  });

  const sortedRooms = [...filteredRooms].sort((a, b) => {
    if (sortBy === 'price-asc') return a.pricePerNight - b.pricePerNight;
    if (sortBy === 'price-desc') return b.pricePerNight - a.pricePerNight;
    if (sortBy === 'capacity') return b.capacity - a.capacity;
    return 0;
  });

  return (
    <div className="bg-[#02131A] text-[#F5F1E6] min-h-screen pt-12 pb-24">
      <SEO
        title="Rooms & Luxury Suites"
        description="Browse all suites and rooms at Emahlen Suites, Awka. From our budget-friendly Standard Room to presidential Apartments and Double Suites."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Accommodations"
          title="Rooms & Opulent Suites"
          description="Every chamber at Emahlen Suites is appointed with plush furnishings, silent climate control, smart entertainment, and attentive 24/7 service."
        />

        {/* Animated Announcement Moving from Left to Right at the Hero Section */}
        <div className="relative overflow-hidden w-full bg-[#04202B] border-2 border-[#D4AF37]/70 rounded-xl py-3 px-3.5 sm:px-5 mb-10 shadow-lg shadow-[#D4AF37]/15 flex items-center">
          <style>{`
            @keyframes marqueeLoop {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            .marquee-left-to-right {
              display: inline-flex;
              white-space: nowrap;
              animation: marqueeLoop 24s linear infinite;
              will-change: transform;
            }
          `}</style>
          <div className="flex items-center gap-1.5 px-3 py-1 bg-[#02131A] border border-[#D4AF37] rounded-lg text-[#D4AF37] text-[11px] font-bold uppercase tracking-wider shrink-0 z-10 shadow-md mr-3">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] animate-pulse" />
            Special Notice
          </div>
          <div className="overflow-hidden w-full relative">
            <div className="marquee-left-to-right flex items-center">
              {[0, 1].map((group) => (
                <div
                  key={group}
                  className="flex items-center gap-8 shrink-0 pr-8"
                  aria-hidden={group === 1}
                >
                  <span className="font-serif text-sm sm:text-base font-semibold text-[#F5F1E6] tracking-wide">
                    Welcome to Emahlen Suites Awka. Direct booking holds room without advance surcharge
                  </span>
                  <span className="text-[#D4AF37] text-sm">✦</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Filter & Sort Controls - Arranged and Aligned for Mobile & Desktop */}
        <div className="bg-[#07202B] border border-[#50411E] rounded-xl p-3.5 sm:p-5 mb-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4 shadow-md">
          {/* Category Tabs */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 w-full md:w-auto">
            <span className="text-xs uppercase tracking-wider text-[#D4AF37] font-semibold flex items-center gap-1.5 shrink-0">
              <Filter className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Category:</span>
            </span>
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 w-full">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-11 text-center py-2 px-3 sm:px-4 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                    selectedCategory === cat
                      ? 'bg-[#D4AF37] text-[#02131A] font-semibold shadow-md'
                      : 'bg-[#02131A] text-[#F5F1E6] hover:text-[#D4AF37] border border-[#50411E]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Sort Selector */}
          <div className="flex items-center justify-between sm:justify-end gap-2.5 pt-3 md:pt-0 border-t border-[#50411E]/40 md:border-t-0 w-full md:w-auto">
            <label htmlFor="sort-by" className="text-xs uppercase tracking-wider text-[#F5F1E6]/75 shrink-0 font-medium">
              Sort By:
            </label>
            <select
              id="sort-by"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="min-h-11 bg-[#02131A] border border-[#50411E] text-xs sm:text-sm text-[#F5F1E6] rounded-lg px-3 py-2 focus:border-[#D4AF37] focus:outline-none flex-1 sm:flex-initial"
            >
              <option value="featured">Featured Order</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="capacity">Guest Capacity</option>
            </select>
          </div>
        </div>

        {/* Room Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedRooms.map((room) => (
            <RoomCard
              key={room.id}
              room={room}
            />
          ))}
        </div>

        {/* Standard Inclusions Strip */}
        <div className="mt-16 bg-[#07202B]/60 border border-[#50411E] rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-2 text-[#D4AF37] font-serif text-lg font-medium mb-4">
            <Sparkles className="w-5 h-5 text-[#D4AF37]" />
            <span>Complimentary With Every Stay</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs sm:text-sm text-[#F5F1E6]/85">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
              <span>24/7 Guaranteed Power Supply</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
              <span>High-Speed Fiber Wi-Fi Access</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
              <span>Full Access to Swimming Pool</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
              <span>Equipped Fitness Gym Privileges</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
