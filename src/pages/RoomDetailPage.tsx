import React from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Users,
  Bed,
  CheckCircle2,
  CalendarCheck,
  MessageSquareText,
  ArrowLeft,
  ShieldCheck,
  Sparkles,
  Maximize2,
} from 'lucide-react';
import { rooms, formatNaira, siteConfig } from '../data/mockData.js';
import { getStoredRooms } from '../services/adminStore.js';
import { RoomCard } from '../components/RoomCard.js';
import { SafeImage } from '../components/SafeImage.js';
import { SEO } from '../components/SEO.js';
import { NotFoundPage } from './NotFoundPage.js';

export const RoomDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [allRooms] = React.useState(() => getStoredRooms());
  const [imageSelection, setImageSelection] = React.useState({ roomId: id, index: 0 });

  const room = allRooms.find((r) => r.id === id) || rooms.find((r) => r.id === id);

  if (!room) {
    return <NotFoundPage />;
  }

  const selectedImageIndex =
    imageSelection.roomId === id && imageSelection.index < room.images.length
      ? imageSelection.index
      : 0;
  const otherRooms = allRooms.filter((r) => r.id !== room.id).slice(0, 3);

  const handleWhatsAppInquiry = () => {
    const text = `Hello Emahlen Suites, I would like to inquire about booking the *${room.name}* (${formatNaira(
      room.pricePerNight
    )} / night) at your Awka hotel. Please let me know current availability.`;
    const url = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-[#02131A] text-[#F5F1E6] min-h-screen pt-8 pb-24">
      <SEO
        title={`${room.name} - ${room.category}`}
        description={`${room.name} at Emahlen Suites, Awka: ${room.shortDescription}`}
        image={room.images[0]}
        type="product"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: `${room.name} - Emahlen Suites Awka`,
          description: room.shortDescription,
          image: room.images,
          brand: { '@type': 'Brand', name: 'Emahlen Suites' },
          offers: {
            '@type': 'Offer',
            priceCurrency: 'NGN',
            price: room.pricePerNight,
            availability: 'https://schema.org/InStock',
            url: `${siteConfig.url}/rooms/${room.id}`,
          },
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb / Back button */}
        <div className="mb-6">
          <Link
            to="/rooms"
            className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#D4AF37] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Accommodations</span>
          </Link>
        </div>

        {/* Main Grid: Left Details, Right Booking Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column (8 cols) */}
          <div className="lg:col-span-8 flex flex-col">
            {/* Main Image Showcase */}
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-[#50411E] bg-[#07202B] shadow-2xl mb-3">
              <SafeImage
                src={room.images[selectedImageIndex] || room.images[0]}
                alt={`${room.name} view at Emahlen Suites Awka`}
                width="1200"
                height="675"
                className="w-full h-full object-cover transition-all duration-300"
              />
              <div className="absolute top-4 left-4">
                <span className="bg-[#D4AF37] text-[#02131A] font-semibold text-xs tracking-wider uppercase px-3 py-1 rounded-full shadow-lg">
                  {room.category}
                </span>
              </div>
            </div>

            {/* Thumbnail Selectors */}
            {room.images && room.images.length > 1 && (
              <div className="grid grid-cols-3 gap-3 mb-8">
                {room.images.map((img, idx) => (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    onClick={() => setImageSelection({ roomId: id ?? '', index: idx })}
                    aria-label={`View photo ${idx + 1}`}
                    className={`relative aspect-video rounded-xl overflow-hidden border transition-all cursor-pointer ${
                      selectedImageIndex === idx
                        ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]/50 shadow-md'
                        : 'border-[#50411E]/70 opacity-60 hover:opacity-100 hover:border-[#D4AF37]/60'
                    }`}
                  >
                    <SafeImage
                      src={img}
                      alt={`${room.name} angle ${idx + 1}`}
                      width="400"
                      height="225"
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Room Title & Specs */}
            <div className="border-b border-[#50411E]/80 pb-6 mb-8">
              <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">
                Emahlen Suites Sanctuary
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#F5F1E6] mt-1 mb-4">
                {room.name}
              </h1>

              {/* Key Specs Pills */}
              <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-[#F5F1E6]/85">
                <div className="flex items-center gap-2 bg-[#07202B] border border-[#50411E] px-3.5 py-2 rounded-lg">
                  <Users className="w-4 h-4 text-[#D4AF37]" />
                  <span>Up to {room.capacity} Guests</span>
                </div>

                {room.bedType && (
                  <div className="flex items-center gap-2 bg-[#07202B] border border-[#50411E] px-3.5 py-2 rounded-lg">
                    <Bed className="w-4 h-4 text-[#D4AF37]" />
                    <span>{room.bedType}</span>
                  </div>
                )}

                {room.sizeSqM && (
                  <div className="flex items-center gap-2 bg-[#07202B] border border-[#50411E] px-3.5 py-2 rounded-lg">
                    <Maximize2 className="w-4 h-4 text-[#D4AF37]" />
                    <span>{room.sizeSqM} m² Luxury Space</span>
                  </div>
                )}
              </div>
            </div>

            {/* Narrative Description */}
            <div className="mb-10">
              <h2 className="font-serif text-2xl font-medium text-[#F5F1E6] mb-3">
                Chamber Overview
              </h2>
              <p className="text-[#F5F1E6]/85 text-base sm:text-lg leading-relaxed font-light mb-4">
                {room.shortDescription}
              </p>
              <p className="text-[#F5F1E6]/80 text-sm leading-relaxed font-light">
                Every reservation at Emahlen Suites comes with attentive 24/7 front desk service, room service delivery, daily professional housekeeping, and uninterrupted power and high-speed fiber internet.
              </p>
            </div>

            {/* Complete Amenities */}
            <div className="mb-10">
              <h2 className="font-serif text-2xl font-medium text-[#F5F1E6] mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#D4AF37]" />
                <span>Included Room Amenities</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {room.amenities.map((amenity, idx) => (
                  <div
                    key={`${amenity}-${idx}`}
                    className="flex items-center gap-3 p-3 rounded-lg bg-[#07202B]/60 border border-[#50411E]/70 text-sm text-[#F5F1E6]/90"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column (4 cols) - Sticky Booking Card */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 bg-[#07202B] border border-[#50411E] rounded-2xl p-6 sm:p-7 shadow-2xl">
              <div className="border-b border-[#50411E]/80 pb-5 mb-5">
                <span className="text-xs text-[#F5F1E6]/70 uppercase tracking-wider block">
                  Nightly Rate
                </span>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="font-serif text-3xl font-bold text-[#D4AF37]">
                    {formatNaira(room.pricePerNight)}
                  </span>
                  <span className="text-xs text-[#F5F1E6]/70">/ night</span>
                </div>
                <span className="text-[11px] text-[#D4AF37] mt-1 block">
                  ✓ Direct rates, no hidden reservation fees
                </span>
              </div>

              <div className="space-y-3.5 mb-6 text-xs text-[#F5F1E6]/80">
                <div className="flex items-center justify-between py-1 border-b border-[#50411E]/50">
                  <span>Capacity</span>
                  <span className="font-semibold text-[#F5F1E6]">{room.capacity} Guests</span>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-[#50411E]/50">
                  <span>Bed Arrangement</span>
                  <span className="font-semibold text-[#F5F1E6]">{room.bedType || 'King Bed'}</span>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-[#50411E]/50">
                  <span>Availability</span>
                  <span className="font-semibold text-[#D4AF37]">
                    Available for Booking
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <Link
                  to={`/book?room=${room.id}`}
                  className="btn-gold-shine w-full bg-[#D4AF37] hover:bg-[#C59B27] active:bg-[#AA821C] text-[#02131A] font-semibold text-sm py-3.5 px-4 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-lg shadow-[#D4AF37]/20 cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4 text-[#02131A]" />
                  <span>Book This Room Now</span>
                </Link>

                <button
                  type="button"
                  onClick={handleWhatsAppInquiry}
                  className="w-full bg-[#02131A] hover:bg-[#02131A]/80 border border-[#25D366] text-[#25D366] hover:text-white hover:bg-[#25D366] font-medium text-xs sm:text-sm py-3 px-4 rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageSquareText className="w-4 h-4" />
                  <span>Reserve via WhatsApp</span>
                </button>
              </div>

              <div className="mt-5 pt-4 border-t border-[#50411E]/60 flex items-center gap-2 text-[11px] text-[#F5F1E6]/70">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>Instant reservation confirmation & front desk support</span>
              </div>
            </div>
          </div>
        </div>

        {/* Similar Rooms Section */}
        {otherRooms.length > 0 && (
          <div className="mt-20 pt-16 border-t border-[#50411E]/80">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#F5F1E6] mb-8">
              Other Accommodations You May Like
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {otherRooms.map((r) => (
                <RoomCard key={r.id} room={r} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
