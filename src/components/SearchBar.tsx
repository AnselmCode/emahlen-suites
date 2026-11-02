import React, { useState } from 'react';
import { Calendar, BedDouble, Search, AlertCircle } from 'lucide-react';
import { rooms } from '../data/mockData.js';

interface SearchBarProps {
  onSearch?: (criteria: {
    checkIn: string;
    checkOut: string;
    roomType: string;
    guests?: number | string;
  }) => void;
  className?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  onSearch,
  className = '',
}) => {
  // Format today's date for disabling past dates (YYYY-MM-DD)
  const todayStr = new Date().toISOString().split('T')[0];

  // Fields start EMPTY
  const [checkIn, setCheckIn] = useState<string>('');
  const [checkOut, setCheckOut] = useState<string>('');
  const [roomType, setRoomType] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');

  // Calculate day after check-in for min check-out date
  const getMinCheckOut = () => {
    if (!checkIn) {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      return tomorrow.toISOString().split('T')[0];
    }
    const d = new Date(checkIn);
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  };

  const handleCheckInChange = (val: string) => {
    setCheckIn(val);
    setErrorMessage('');
    // If checkOut was before or equal to new checkIn, reset checkOut
    if (checkOut && val && checkOut <= val) {
      setCheckOut('');
    }
  };

  const isComplete = Boolean(checkIn && checkOut && roomType);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!checkIn || !checkOut || !roomType) {
      const missing: string[] = [];
      if (!checkIn) missing.push('check-in date');
      if (!checkOut) missing.push('check-out date');
      if (!roomType) missing.push('room/suite');
      setErrorMessage(
        `Please choose your ${missing.join(', ')} before checking availability.`
      );
      return;
    }

    setErrorMessage('');
    if (onSearch) {
      onSearch({
        checkIn,
        checkOut,
        roomType,
        guests: 2,
      });
    }
  };

  return (
    <div
      className={`w-full bg-[#04202B]/95 border border-[#50411E] shadow-2xl p-4 sm:p-5 lg:p-6 rounded-2xl transition-all duration-300 hover:border-[#D4AF37]/60 ${className}`}
    >
      <form onSubmit={handleSubmit} className="w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
          {/* Check-In - Standard native calendar showing dd/mm/yyyy */}
          <div className="flex flex-col text-left">
            <label
              htmlFor="search-check-in"
              className="text-xs uppercase tracking-widest text-[#D4AF37] font-medium flex items-center gap-1.5 mb-2"
            >
              <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
              <span>Check-In</span>
            </label>
            <div>
              <input
                id="search-check-in"
                type="date"
                value={checkIn}
                min={todayStr}
                onChange={(e) => handleCheckInChange(e.target.value)}
                className="w-full bg-[#02131A] border border-[#50411E] rounded-lg px-3.5 py-3 text-sm text-[#F5F1E6] font-medium focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] focus:outline-none transition-colors cursor-pointer"
                required
              />
            </div>
          </div>

          {/* Check-Out - Standard native calendar showing dd/mm/yyyy */}
          <div className="flex flex-col text-left">
            <label
              htmlFor="search-check-out"
              className="text-xs uppercase tracking-widest text-[#D4AF37] font-medium flex items-center gap-1.5 mb-2"
            >
              <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
              <span>Check-Out</span>
            </label>
            <div>
              <input
                id="search-check-out"
                type="date"
                value={checkOut}
                min={getMinCheckOut()}
                onChange={(e) => {
                  setCheckOut(e.target.value);
                  setErrorMessage('');
                }}
                className="w-full bg-[#02131A] border border-[#50411E] rounded-lg px-3.5 py-3 text-sm text-[#F5F1E6] font-medium focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] focus:outline-none transition-colors cursor-pointer"
                required
              />
            </div>
          </div>

          {/* Rooms Selection (Guests removed entirely) */}
          <div className="flex flex-col text-left">
            <label
              htmlFor="search-room-category"
              className="text-xs uppercase tracking-widest text-[#D4AF37] font-medium flex items-center gap-1.5 mb-2"
            >
              <BedDouble className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
              <span>Rooms</span>
            </label>
            <div>
              <select
                id="search-room-category"
                value={roomType}
                onChange={(e) => {
                  setRoomType(e.target.value);
                  setErrorMessage('');
                }}
                aria-label="Select rooms"
                className={`w-full bg-[#02131A] border border-[#50411E] rounded-lg px-3.5 py-3 text-sm font-medium focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] focus:outline-none transition-colors cursor-pointer truncate ${
                  !roomType ? 'text-[#F5F1E6]/50' : 'text-[#F5F1E6]'
                }`}
                required
              >
                <option value="" disabled hidden>
                  Select rooms
                </option>
                <option value="all">All Suites & Rooms</option>
                {rooms.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name} ({r.category})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex flex-col justify-end">
            <button
              type="submit"
              disabled={!isComplete}
              aria-disabled={!isComplete}
              className={`w-full py-3 px-5 rounded-lg flex items-center justify-center gap-2 font-semibold text-sm transition-all duration-200 min-h-[46px] ${
                isComplete
                  ? 'btn-gold-shine bg-[#D4AF37] hover:bg-[#C59B27] active:bg-[#AA821C] text-[#02131A] shadow-lg shadow-[#D4AF37]/20 hover:shadow-[#D4AF37]/40 cursor-pointer'
                  : 'bg-[#50411E]/40 text-[#F5F1E6]/40 border border-[#50411E]/50 cursor-not-allowed'
              }`}
            >
              <Search
                className={`w-4 h-4 stroke-[2.5] ${
                  isComplete ? 'text-[#02131A]' : 'text-[#F5F1E6]/40'
                }`}
                aria-hidden="true"
              />
              <span>Check Availability</span>
            </button>
          </div>
        </div>

        {/* Friendly notification message if incomplete */}
        {errorMessage && (
          <div className="mt-4 p-3 rounded-lg bg-[#50411E]/30 border border-[#D4AF37]/40 flex items-center gap-2 text-xs text-[#D4AF37]">
            <AlertCircle className="w-4 h-4 shrink-0 text-[#D4AF37]" />
            <span>{errorMessage}</span>
          </div>
        )}
      </form>
    </div>
  );
};
