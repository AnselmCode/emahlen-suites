import React, { useEffect, useState } from 'react';
import { gallery } from '../data/mockData.js';
import { SEO } from '../components/SEO.js';
import { SafeImage } from '../components/SafeImage.js';
import { X, ChevronLeft, ChevronRight, Maximize2, Camera } from 'lucide-react';

export const GalleryPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  useEffect(() => {
    setActivePhotoIndex(null);
    document.body.style.overflow = 'unset';
  }, [activeFilter]);

  useEffect(() => {
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const filters = ['All', 'Architecture', 'Suites', 'Dining & Bar', 'Leisure & Pool'];

  const filteredItems = gallery.filter((item) => {
    if (activeFilter === 'All') return true;
    const c = item.caption.toLowerCase();
    if (activeFilter === 'Architecture') {
      return c.includes('exterior') || c.includes('emblem') || c.includes('landmark') || c.includes('entrance') || c.includes('facade') || c.includes('ground');
    }
    if (activeFilter === 'Suites') {
      return c.includes('suite') || c.includes('room') || c.includes('apartment') || c.includes('chamber') || c.includes('bedroom') || c.includes('living') || c.includes('furnishing');
    }
    if (activeFilter === 'Dining & Bar') {
      return c.includes('dining') || c.includes('bar') || c.includes('lounge') || c.includes('culinary');
    }
    if (activeFilter === 'Leisure & Pool') {
      return c.includes('pool') || c.includes('spa') || c.includes('fitness') || c.includes('hospitality') || c.includes('ambience') || c.includes('venue');
    }
    return true;
  });

  const openLightbox = (index: number) => {
    setActivePhotoIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setActivePhotoIndex(null);
    document.body.style.overflow = 'unset';
  };

  const nextPhoto = () => {
    if (activePhotoIndex !== null) {
      setActivePhotoIndex((activePhotoIndex + 1) % filteredItems.length);
    }
  };

  const prevPhoto = () => {
    if (activePhotoIndex !== null) {
      setActivePhotoIndex(
        (activePhotoIndex - 1 + filteredItems.length) % filteredItems.length
      );
    }
  };

  return (
    <div className="bg-[#02131A] text-[#F5F1E6] min-h-screen pt-12 pb-24">
      <SEO
        title="Photo Gallery & Visual Tour"
        description="Explore the architecture, luxury suites, swimming pool, restaurant, and bar at Emahlen Suites, Awka."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Gallery Header with Ornate Camera Crest */}
        <div className="mb-12 sm:mb-16 text-center max-w-3xl mx-auto">
          {/* Fancy Gold Camera Crest Emblem */}
          <div className="flex items-center justify-center mb-4">
            <div className="relative flex items-center justify-center">
              <span className="hidden sm:block absolute -left-16 w-12 h-px bg-gradient-to-r from-transparent to-[#D4AF37]/70" />
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#04202B] border-2 border-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.25)] flex items-center justify-center ring-4 ring-[#50411E]/40">
                <Camera className="w-7 h-7 text-[#D4AF37] stroke-[1.75]" aria-hidden="true" />
              </div>
              <span className="hidden sm:block absolute -right-16 w-12 h-px bg-gradient-to-l from-transparent to-[#D4AF37]/70" />
            </div>
          </div>

          {/* Eyebrow */}
          <div className="inline-flex items-center justify-center gap-2 mb-2 text-xs sm:text-sm font-medium tracking-[0.28em] uppercase text-[#D4AF37]">
            <Camera className="w-3.5 h-3.5 text-[#D4AF37] sm:hidden" />
            <span>Visual Tour</span>
          </div>

          {/* Large Serif Title */}
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[#F5F1E6] leading-tight mb-3">
            The Emahlen Suites Gallery
          </h1>

          {/* Elegant gold divider ornament */}
          <div className="flex items-center justify-center gap-3 my-4" aria-hidden="true">
            <span className="w-12 sm:w-16 h-px bg-gradient-to-r from-transparent to-[#D4AF37]/70" />
            <span className="w-1.5 h-1.5 rotate-45 bg-[#D4AF37] shadow-sm shadow-[#D4AF37]" />
            <span className="w-12 sm:w-16 h-px bg-gradient-to-l from-transparent to-[#D4AF37]/70" />
          </div>

          {/* Description */}
          <p className="text-[#F5F1E6]/80 text-sm sm:text-base leading-relaxed font-light mt-2">
            Take an intimate visual voyage across our grounds, guest chambers, recreation amenities, and culinary venues.
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`min-h-11 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                activeFilter === filter
                  ? 'bg-[#D4AF37] text-[#02131A] font-semibold'
                  : 'bg-[#07202B] text-[#F5F1E6] hover:text-[#D4AF37] border border-[#50411E]'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => openLightbox(index)}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#50411E] hover:border-[#D4AF37] bg-[#07202B] cursor-pointer shadow-xl transition-all duration-300"
            >
              <SafeImage
                src={item.url}
                alt={item.caption}
                loading="lazy"
                width="600"
                height="450"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Hover overlay with zoom icon and caption */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#02131A] via-[#02131A]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-between">
                <div className="self-end bg-[#02131A]/80 p-2 rounded-lg text-[#D4AF37]">
                  <Maximize2 className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-[#D4AF37] block mb-1">
                    Emahlen Suites
                  </span>
                  <p className="font-serif text-sm sm:text-base font-medium text-[#F5F1E6]">
                    {item.caption}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhotoIndex !== null && filteredItems[activePhotoIndex] && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <div
            className="relative max-w-5xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              type="button"
              onClick={closeLightbox}
              className="absolute -top-14 right-0 p-3 text-[#F5F1E6] hover:text-[#D4AF37] transition-colors"
              aria-label="Close photo preview"
            >
              <X className="w-7 h-7" />
            </button>

            {/* Nav Arrows */}
            <button
              type="button"
              onClick={prevPhoto}
              className="absolute left-2 sm:-left-12 top-1/2 -translate-y-1/2 p-3 bg-[#02131A]/80 hover:bg-[#D4AF37] text-[#F5F1E6] hover:text-[#02131A] rounded-full border border-[#50411E] transition-colors"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              type="button"
              onClick={nextPhoto}
              className="absolute right-2 sm:-right-12 top-1/2 -translate-y-1/2 p-3 bg-[#02131A]/80 hover:bg-[#D4AF37] text-[#F5F1E6] hover:text-[#02131A] rounded-full border border-[#50411E] transition-colors"
              aria-label="Next photo"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Main Image */}
            <div className="max-h-[75vh] overflow-hidden rounded-xl border border-[#50411E] bg-[#02131A]">
              <SafeImage
                src={filteredItems[activePhotoIndex].url}
                alt={filteredItems[activePhotoIndex].caption}
                width="1200"
                height="800"
                className="max-h-[75vh] min-h-[50vh] w-full max-w-3xl object-contain"
              />
            </div>

            {/* Caption */}
            <div className="mt-4 text-center">
              <p className="font-serif text-base sm:text-lg text-[#F5F1E6]">
                {filteredItems[activePhotoIndex].caption}
              </p>
              <span className="text-xs text-[#D4AF37] tracking-wider uppercase mt-1 block">
                {activePhotoIndex + 1} of {filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
