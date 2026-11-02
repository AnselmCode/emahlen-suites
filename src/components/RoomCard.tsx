import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, Bed, Check, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { formatNaira } from '../data/mockData.js';
import { SafeImage } from './SafeImage.js';

export interface RoomData {
  id: string;
  name: string;
  category: string;
  pricePerNight: number;
  capacity: number;
  bedType?: string;
  sizeSqM?: number;
  shortDescription: string;
  amenities: string[];
  images: string[];
  unitsAvailable?: number;
}

interface RoomCardProps {
  room: RoomData;
}

const CATEGORY_COLORS: Record<string, string> = {
  Luxury: 'bg-[#D4AF37] text-[#02131A] font-semibold border border-[#D4AF37]',
  Business: 'bg-[#04202B] text-[#D4AF37] border border-[#D4AF37]/60',
  Budget: 'bg-[#04202B] text-[#F5F1E6] border border-[#50411E]',
};

const DEFAULT_ROOM_IMAGE =
  'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80';

export const RoomCard: React.FC<RoomCardProps> = ({ room }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const imageList =
    room.images && room.images.length > 0 ? room.images : [DEFAULT_ROOM_IMAGE];
  const totalSlides = imageList.length;

  const handlePrev = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const handleDotClick = (e: React.MouseEvent, index: number) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentSlide(index);
  };

  const badgeStyle =
    CATEGORY_COLORS[room.category] || 'bg-[#04202B] text-[#D4AF37] border border-[#50411E]';

  return (
    <article className="group bg-[#04202B]/95 rounded-2xl border border-[#50411E] hover:border-[#D4AF37]/80 hover:shadow-[0_10px_25px_-5px_rgba(212,175,55,0.18)] hover:-translate-y-1 transition-all duration-300 ease-out flex flex-col overflow-hidden shadow-lg">
      {/* Room Image Carousel Container */}
      <div className="relative aspect-video w-full overflow-hidden bg-[#02131A] select-none">
        {/* Sliding Image Track */}
        <div
          className="flex w-full h-full transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {imageList.map((imgUrl, idx) => (
            <div key={`${imgUrl}-${idx}`} className="w-full h-full shrink-0 relative bg-[#02131A]">
              <SafeImage
                src={imgUrl}
                alt={`${room.name} photo ${idx + 1}`}
                loading={idx === 0 ? 'eager' : 'lazy'}
                width="600"
                height="338"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* Subtle Overlay */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#02131A]/70 via-transparent to-[#02131A]/30" />

        {/* Category Badge */}
        <div className="absolute top-3.5 left-3.5 z-20 pointer-events-none">
          <span
            className={`text-xs uppercase tracking-wider px-3 py-1 rounded-full shadow-md ${badgeStyle}`}
          >
            {room.category}
          </span>
        </div>

        {/* Slide Prev/Next Buttons */}
        {totalSlides > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label={`Previous image of ${room.name}`}
              className="absolute top-1/2 -translate-y-1/2 left-2 z-20 w-11 h-11 rounded-full bg-[#02131A]/85 hover:bg-[#D4AF37] text-[#F5F1E6] hover:text-[#02131A] border border-[#50411E]/80 hover:border-[#D4AF37] flex items-center justify-center transition-all duration-200 backdrop-blur-sm shadow-lg cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label={`Next image of ${room.name}`}
              className="absolute top-1/2 -translate-y-1/2 right-2 z-20 w-11 h-11 rounded-full bg-[#02131A]/85 hover:bg-[#D4AF37] text-[#F5F1E6] hover:text-[#02131A] border border-[#50411E]/80 hover:border-[#D4AF37] flex items-center justify-center transition-all duration-200 backdrop-blur-sm shadow-lg cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}

        {/* Slide Dots Indicator */}
        {totalSlides > 1 && (
          <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#02131A]/80 backdrop-blur-md border border-[#50411E]/70 shadow-md">
            {imageList.map((imgUrl, idx) => (
              <button
                key={`dot-${imgUrl}-${idx}`}
                type="button"
                onClick={(e) => handleDotClick(e, idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`relative transition-all duration-300 rounded-full cursor-pointer after:absolute after:-inset-2.5 after:content-[''] ${
                  currentSlide === idx
                    ? 'w-5 h-1.5 bg-[#D4AF37] shadow-sm'
                    : 'w-2 h-2 bg-[#F5F1E6]/40 hover:bg-[#F5F1E6]/80'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Room Info Content */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
        <div>
          {/* Header & Price */}
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-2.5">
            <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#F5F1E6] group-hover:text-[#D4AF37] transition-colors duration-250">
              <Link to={`/rooms/${room.id}`} className="focus:outline-none focus-visible:underline">
                {room.name}
              </Link>
            </h3>
            <div className="text-left sm:text-right">
              <span className="text-xl sm:text-2xl font-serif font-semibold text-[#D4AF37]">
                {formatNaira(room.pricePerNight)}
              </span>
              <span className="text-xs text-[#F5F1E6]/70 ml-1">/ night</span>
            </div>
          </div>

          {/* Quick Specs */}
          <div className="flex items-center gap-4 text-xs text-[#F5F1E6]/80 pb-3 border-b border-[#50411E]/70 mb-3">
            <span className="flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
              <span>Up to {room.capacity} Guests</span>
            </span>
            {room.bedType && (
              <span className="flex items-center gap-1.5">
                <Bed className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                <span>{room.bedType}</span>
              </span>
            )}
            {room.sizeSqM && (
              <span className="hidden sm:inline-block text-[#F5F1E6]/60">
                {room.sizeSqM} m²
              </span>
            )}
          </div>

          {/* Description */}
          <p className="text-sm text-[#F5F1E6]/85 line-clamp-2 mb-4 font-light leading-relaxed">
            {room.shortDescription}
          </p>

          {/* Key Amenities Preview */}
          <div className="grid grid-cols-2 gap-x-2 gap-y-1.5 mb-5 text-xs text-[#F5F1E6]/80">
            {room.amenities.slice(0, 4).map((amenity, idx) => (
              <div key={`${amenity}-${idx}`} className="flex items-center gap-1.5 truncate">
                <Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" aria-hidden="true" />
                <span className="truncate">{amenity}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-2 grid grid-cols-2 gap-2.5">
          <Link
            to={`/rooms/${room.id}`}
            className="min-h-11 w-full text-center border border-[#D4AF37]/50 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 text-[#F5F1E6] hover:text-[#D4AF37] text-xs sm:text-sm font-medium py-2.5 px-3 rounded-lg transition-all duration-250 flex items-center justify-center gap-1"
          >
            <span>Details</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>

          <Link
            to={`/book?room=${room.id}`}
            className="btn-gold-shine min-h-11 w-full bg-[#D4AF37] hover:bg-[#C59B27] active:bg-[#AA821C] text-[#02131A] text-xs sm:text-sm font-semibold py-2.5 px-3 rounded-lg transition-all duration-250 flex items-center justify-center gap-1 shadow-md shadow-[#D4AF37]/20 cursor-pointer text-center"
          >
            <span>View & Book</span>
          </Link>
        </div>
      </div>
    </article>
  );
};
