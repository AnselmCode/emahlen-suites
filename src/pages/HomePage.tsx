import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  MapPin,
  Crown,
  ShieldCheck,
  Clock,
  MessageSquareText,
  CalendarCheck,
  Check,
  Zap,
  Play,
  Pause,
  Film,
} from 'lucide-react';
import { SEO } from '../components/SEO.js';
import { SearchBar } from '../components/SearchBar.js';
import { SectionHeading } from '../components/SectionHeading.js';
import { RoomCard, RoomData } from '../components/RoomCard.js';
import { SafeImage } from '../components/SafeImage.js';
import {
  siteConfig,
  trustBadges,
} from '../data/mockData.js';
import { getStoredRooms } from '../services/adminStore.js';
import { getVideoEmbedUrl } from '../utils/videoEmbed.js';

const getTrustIcon = (id: string) => {
  switch (id) {
    case 'location':
      return <MapPin className="w-5 h-5 text-[#D4AF37]" aria-hidden="true" />;
    case 'rooms':
      return <Crown className="w-5 h-5 text-[#D4AF37]" aria-hidden="true" />;
    case 'security':
      return <ShieldCheck className="w-5 h-5 text-[#D4AF37]" aria-hidden="true" />;
    case 'desk':
    default:
      return <Clock className="w-5 h-5 text-[#D4AF37]" aria-hidden="true" />;
  }
};

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [roomsList, setRoomsList] = useState<RoomData[]>(() => getStoredRooms());
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const videoContainerRef = useRef<HTMLDivElement | null>(null);
  const videoEmbedUrl = getVideoEmbedUrl(siteConfig.videoTourUrl);

  useEffect(() => {
    const handleRoomsUpdate = () => {
      setRoomsList(getStoredRooms());
    };
    window.addEventListener('emahlen_rooms_updated', handleRoomsUpdate);
    return () => window.removeEventListener('emahlen_rooms_updated', handleRoomsUpdate);
  }, []);

  // IntersectionObserver: automatically stop/pause video when visitor scrolls past it
  useEffect(() => {
    if (!videoContainerRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting && entry.intersectionRatio < 0.2) {
            setIsVideoPlaying(false);
          }
        });
      },
      {
        threshold: [0, 0.2, 0.5],
      }
    );

    observer.observe(videoContainerRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSearch = (criteria: any) => {
    const query = new URLSearchParams();
    if (criteria.roomType && criteria.roomType !== 'all') {
      query.set('room', criteria.roomType);
    }
    if (criteria.checkIn) {
      query.set('checkIn', criteria.checkIn);
    }
    if (criteria.checkOut) {
      query.set('checkOut', criteria.checkOut);
    }
    if (criteria.guests) {
      query.set('guests', String(criteria.guests));
    }
    navigate(`/book${query.toString() ? `?${query.toString()}` : ''}`);
  };

  return (
    <div className="bg-[#02131A] text-[#F5F1E6]">
      <SEO
        title="Luxury Hotel & Suites in Awka"
        description="Experience unparalleled hospitality at Emahlen Suites, Awka, Anambra State. Featuring luxury suites, fine dining, swimming pool, gym, and 24/7 security."
      />

      {/* SECTION 1: HERO - MAGAZINE WORTHY EDITORIAL ARCHITECTURAL SHOWCASE */}
      <section className="relative min-h-[92vh] sm:min-h-[88vh] lg:min-h-[95vh] flex items-center justify-center overflow-hidden bg-[#02131A]">
        {/* Crystal-Sharp High-Definition Hotel Architecture Image */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <SafeImage
            src={siteConfig.heroImageUrl}
            alt="Emahlen Suites Grand Hotel Building in Awka"
            width="1920"
            height="1080"
            style={{ imageRendering: '-webkit-optimize-contrast' }}
            className="ken-burns-hero w-full h-full object-cover object-center filter contrast-[1.06] saturate-[1.08] brightness-[0.88]"
          />
          {/* Refined Magazine Editorial Vignette */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#02131A]/85 via-transparent to-transparent h-40 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#02131A] via-[#02131A]/60 to-transparent pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(2,19,26,0.55)_100%)] pointer-events-none" />
        </div>

        {/* Hero Editorial Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 flex flex-col items-center text-center">
          {/* Small uppercase spaced-out text */}
          <div className="inline-flex items-center gap-3 mb-5">
            <span className="w-8 sm:w-14 h-px bg-[#D4AF37]" />
            <span className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37] font-semibold drop-shadow-md">
              AWKA · ANAMBRA STATE
            </span>
            <span className="w-8 sm:w-14 h-px bg-[#D4AF37]" />
          </div>

          {/* Thin Gold Line Above Headline */}
          <div className="w-24 sm:w-40 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mb-5" />

          {/* Large Playfair Display Headline with Crisp Shadow */}
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-[#F5F1E6] max-w-4xl leading-[1.12] mb-5 drop-shadow-[0_4px_16px_rgba(2,19,26,0.9)]">
            Experience Royal Splendor at{' '}
            <span className="text-[#D4AF37] italic font-normal block sm:inline">
              Emahlen Suites
            </span>
          </h1>

          {/* Thin Gold Line Below Headline */}
          <div className="w-24 sm:w-40 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mb-6" />

          {/* Tagline */}
          <p className="text-base sm:text-lg md:text-xl text-[#F5F1E6] font-light max-w-2xl mb-10 leading-relaxed drop-shadow-[0_2px_10px_rgba(2,19,26,0.95)]">
            {siteConfig.tagline}. Located along the Enugu-Onitsha Expressway near the Kwata Junction flyover.
          </p>

          {/* Prominent Booking Search Bar */}
          <div className="w-full max-w-5xl mt-2">
            <SearchBar onSearch={handleSearch} />
          </div>
        </div>
      </section>

      {/* SECTION 2: TRUST STRIP - PERFECTLY ALIGNED GRID */}
      <section
        className="relative z-20 -mt-6 sm:-mt-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        aria-label="Hotel Highlights"
      >
        <div className="bg-[#04202B] border border-[#50411E] rounded-2xl shadow-2xl p-4 sm:p-6 lg:p-7">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {trustBadges.map((badge) => (
              <div
                key={badge.id}
                className="flex items-center gap-4 p-4 rounded-xl bg-[#02131A]/60 border border-[#50411E]/60 hover:border-[#D4AF37]/50 transition-colors h-full"
              >
                <div className="w-12 h-12 rounded-xl bg-[#04202B] border border-[#D4AF37]/60 flex items-center justify-center shrink-0 shadow-sm">
                  {getTrustIcon(badge.id)}
                </div>
                <div className="flex flex-col justify-center min-w-0">
                  <h3 className="font-serif text-sm sm:text-base font-semibold text-[#F5F1E6] leading-tight">
                    {badge.title}
                  </h3>
                  <p className="text-xs text-[#F5F1E6]/75 mt-1 font-light leading-snug">
                    {badge.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: FEATURED ROOMS (CURATED SUITES) */}
      <section className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="rooms">
        <SectionHeading
          eyebrow="Accommodations"
          title="Rooms & Opulent Suites"
          description="Every chamber at Emahlen Suites is appointed with plush furnishings, silent climate control, smart entertainment, and attentive 24/7 service."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-9">
          {roomsList.map((room) => (
            <RoomCard
              key={room.id}
              room={room}
            />
          ))}
        </div>
      </section>

      {/* SECTION: PULL-QUOTE SECTION (#04202B with Art-Deco Background) */}
      <section className="py-20 sm:py-24 bg-[#04202B] border-y border-[#50411E]/80 relative overflow-hidden bg-art-deco">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span
            className="font-serif text-6xl sm:text-7xl text-[#D4AF37] leading-none select-none block mb-3 opacity-90"
            aria-hidden="true"
          >
            “
          </span>
          <blockquote className="font-serif italic text-xl sm:text-2xl md:text-3xl text-[#F5F1E6] leading-relaxed mb-6 font-normal">
            True luxury is not merely providing an opulent room—it is creating a serene sanctuary where regal comfort, uninterrupted peace of mind, and genuine warmth welcome you the very moment you step through our doors.
          </blockquote>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
            <span className="w-10 sm:w-16 h-px bg-[#D4AF37]/60" />
            <p className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-semibold text-center">
              The Emahlen Hospitality Promise · Awka
            </p>
            <span className="w-10 sm:w-16 h-px bg-[#D4AF37]/60" />
          </div>
        </div>
      </section>

      {/* SECTION 5: ABOUT / WHY EMAHLEN SUITE (#04202B Background with subtle texture) */}
      <section className="py-20 sm:py-28 bg-[#04202B] border-y border-[#50411E]/80 bg-art-deco" id="about">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left: Building Image in luxury frame */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-2xl overflow-hidden border-2 border-[#50411E] shadow-2xl bg-[#02131A] aspect-[4/3] sm:aspect-[7/5]">
                <SafeImage
                  src={siteConfig.heroImageUrl}
                  alt="Emahlen Suites Building along Enugu-Onitsha Expressway Awka"
                  loading="lazy"
                  width="700"
                  height="500"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#02131A] via-transparent to-transparent" />

                {/* Floating address tag */}
                <div className="absolute bottom-4 left-4 right-4 bg-[#02131A]/95 border border-[#50411E] p-4 rounded-xl text-xs sm:text-sm text-[#F5F1E6]">
                  <div className="flex items-center gap-2 text-[#D4AF37] font-medium uppercase tracking-wider text-[11px] mb-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Strategic Awka Landmark</span>
                  </div>
                  <p className="text-[#F5F1E6]/90 line-clamp-2">
                    Near Kwata Junction flyover, before Solution Fun City, Enugu-Onitsha Expressway.
                  </p>
                </div>
              </div>

              {/* Decorative gold corner motif */}
              <div className="hidden sm:block absolute -top-3 -left-3 w-16 h-16 border-t-2 border-l-2 border-[#D4AF37] rounded-tl-xl pointer-events-none" />
              <div className="hidden sm:block absolute -bottom-3 -right-3 w-16 h-16 border-b-2 border-r-2 border-[#D4AF37] rounded-br-xl pointer-events-none" />
            </div>

            {/* Right: Narrative Content */}
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Why Emahlen Suites"
                title="A Regal Sanctuary in Anambra's Capital"
                center={false}
                className="mb-6"
              />

              <p className="text-[#F5F1E6]/85 text-base sm:text-lg leading-relaxed font-light mb-6">
                Welcome to <strong>Emahlen Suites</strong>, where refined contemporary architectural elegance meets authentic Anambra warmth. Whether you are in Awka for governance, commerce, high-society gatherings, or relaxing leisure, our prime positioning near the prominent <strong>Kwata Junction flyover</strong> and <strong>Solution Fun City</strong> offers unmatched convenience and safety.
              </p>

              {/* Highlights including 24/7 Power Supply with Zap icon */}
              <div className="space-y-4 mb-8 text-sm sm:text-base text-[#F5F1E6]/85">
                {/* 24/7 Power Supply Feature */}
                <div className="flex items-start gap-3.5 p-3 rounded-xl bg-[#02131A]/70 border border-[#D4AF37]/30">
                  <div className="w-8 h-8 rounded-full bg-[#04202B] border border-[#D4AF37] text-[#D4AF37] flex items-center justify-center shrink-0 mt-0.5">
                    <Zap className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                  </div>
                  <div>
                    <strong className="text-[#D4AF37] block font-medium">
                      24/7 Power Supply
                    </strong>
                    <span className="text-xs sm:text-sm text-[#F5F1E6]/80 font-light">
                      Enjoy uninterrupted comfort around the clock with reliable power backup throughout your stay, so lights, air conditioning, and your devices never let you down.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-full bg-[#02131A] border border-[#50411E] text-[#D4AF37] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-4 h-4" />
                  </div>
                  <span>
                    <strong className="text-[#F5F1E6]">Unmatched Accessibility:</strong> Direct connection to the Enugu-Onitsha Expressway for effortless transit across Anambra State.
                  </span>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-full bg-[#02131A] border border-[#50411E] text-[#D4AF37] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-4 h-4" />
                  </div>
                  <span>
                    <strong className="text-[#F5F1E6]">Private, Soundproof Luxury:</strong> Acoustically engineered rooms and suites ensuring undisturbed sleep and executive focus.
                  </span>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-full bg-[#02131A] border border-[#50411E] text-[#D4AF37] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-4 h-4" />
                  </div>
                  <span>
                    <strong className="text-[#F5F1E6]">High-Security Perimeter:</strong> 24-hour uniformed security officers, advanced CCTV surveillance, and secure on-site parking.
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/book"
                  className="btn-gold-shine bg-[#D4AF37] hover:bg-[#C59B27] active:bg-[#AA821C] text-[#02131A] font-semibold text-sm px-7 py-3.5 rounded-lg transition-colors shadow-md shadow-[#D4AF37]/20 flex items-center gap-2 cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4 text-[#02131A]" />
                  <span>Reserve Your Suite</span>
                </Link>

                <Link
                  to="/contact"
                  className="border border-[#D4AF37]/50 hover:border-[#D4AF37] text-[#F5F1E6] hover:text-[#D4AF37] text-sm font-medium px-6 py-3.5 rounded-lg transition-colors"
                >
                  <span>Find Us & Contact</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: VISUAL EXPERIENCE - EXCLUSIVE VIDEO SHOWCASE */}
      <section className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="gallery">
        <SectionHeading
          eyebrow="Visual Experience"
          title="A Glimpse of Emahlen Suites"
          description="Take an intimate cinematic tour across our grand architectural grounds, serene luxury suites, and world-class hospitality venues in Awka."
        />

        {/* Dedicated Video Showcase Card with Vimeo Embed & Scroll Pause */}
        <div className="max-w-4xl mx-auto" ref={videoContainerRef}>
          {isVideoPlaying && videoEmbedUrl ? (
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden border-2 border-[#D4AF37] shadow-2xl bg-black">
              <iframe
                src={`${videoEmbedUrl}?autoplay=1&muted=1&loop=1&autopause=0&playsinline=1&title=0&byline=0&portrait=0`}
                className="w-full h-full border-0"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                referrerPolicy="no-referrer"
                title="Emahlen Suites Video Tour"
              />
              {/* Overlay pause button */}
              <button
                type="button"
                onClick={() => setIsVideoPlaying(false)}
                className="btn-gold-shine absolute top-4 right-4 z-30 min-h-11 bg-[#02131A]/90 hover:bg-[#D4AF37] text-[#D4AF37] hover:text-[#02131A] border border-[#D4AF37] px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 shadow-xl backdrop-blur-md cursor-pointer transition-all"
                title="Pause Video"
              >
                <Pause className="w-3.5 h-3.5" />
                <span>Pause</span>
              </button>
            </div>
          ) : (
            <div
              onClick={() => {
                if (videoEmbedUrl) setIsVideoPlaying(true);
              }}
              className="group relative aspect-video w-full rounded-2xl overflow-hidden border-2 border-[#50411E] hover:border-[#D4AF37] shadow-2xl bg-[#04202B] cursor-pointer transition-all duration-300 hover:shadow-[0_15px_35px_-5px_rgba(212,175,55,0.22)]"
            >
              {/* Video Poster Image (Grand Hotel Exterior) */}
              <SafeImage
                src={siteConfig.heroImageUrl}
                alt="Emahlen Suites Video Showcase Walkthrough"
                width="1280"
                height="720"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 filter brightness-[0.78] contrast-[1.05]"
              />

              {/* Dark Cinematic Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#02131A] via-[#02131A]/35 to-transparent pointer-events-none" />

              {/* Top Video Badge */}
              <div className="absolute top-4 left-4 sm:top-6 sm:left-6">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#02131A]/90 border border-[#D4AF37]/60 text-[#D4AF37] text-xs font-semibold tracking-wider uppercase backdrop-blur-sm shadow-md">
                  <Film className="w-3.5 h-3.5" />
                  <span>Video Showcase</span>
                </span>
              </div>

              {/* Center Glowing Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative flex items-center justify-center">
                  {/* Ping wave on hover */}
                  <span className="absolute w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#D4AF37]/30 animate-ping group-hover:opacity-100 opacity-60 pointer-events-none" />

                  {/* Circular Gold Button */}
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#02131A]/90 group-hover:bg-[#D4AF37] border-2 border-[#D4AF37] flex items-center justify-center shadow-2xl transition-all duration-300 group-hover:scale-110">
                    <Play className="w-8 h-8 sm:w-10 sm:h-10 text-[#D4AF37] group-hover:text-[#02131A] fill-current ml-1 transition-colors" />
                  </div>
                </div>
              </div>

              {/* Bottom Caption Overlay (hidden on mobile screen as requested) */}
              <div className="hidden sm:flex absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold block mb-1">
                    Official Hotel Tour
                  </span>
                  <h3 className="font-serif text-lg sm:text-2xl font-medium text-[#F5F1E6]">
                    Emahlen Suites · Experience the Splendor
                  </h3>
                </div>
                <span className="text-xs text-[#F5F1E6]/90 bg-[#02131A]/90 border border-[#50411E] px-3.5 py-2 rounded-lg shrink-0 self-start sm:self-auto font-medium shadow-sm">
                  Click to Watch Tour
                </span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 7: CALL TO ACTION BAND (#04202B Background with Art-Deco) */}
      <section className="relative py-20 sm:py-24 overflow-hidden border-t border-[#50411E] bg-[#04202B] bg-art-deco">
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37]">
            <Crown className="w-4 h-4 text-[#D4AF37]" />
            <span>Unmatched Hospitality</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium text-[#F5F1E6] mb-4">
            Ready to book your stay?
          </h2>

          <p className="text-base sm:text-lg text-[#F5F1E6]/80 font-light max-w-xl mx-auto mb-9 leading-relaxed">
            Experience royal serenity, gourmet dining, and bespoke concierge care in Awka. Secure your room online or reach out directly on WhatsApp.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/book"
              className="btn-gold-shine w-full sm:w-auto bg-[#D4AF37] hover:bg-[#C59B27] active:bg-[#AA821C] text-[#02131A] font-semibold text-base px-8 py-3.5 rounded-lg transition-all duration-200 shadow-xl shadow-[#D4AF37]/25 flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <CalendarCheck className="w-5 h-5 text-[#02131A]" aria-hidden="true" />
              <span>Book Now</span>
            </Link>

            <a
              href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
                'Hello Emahlen Suites, I would like to reserve a room and make inquiries.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-[#25D366] hover:bg-[#20ba59] active:bg-[#1caa51] text-white font-medium text-base px-8 py-3.5 rounded-lg transition-all duration-200 shadow-xl shadow-[#25D366]/20 flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <MessageSquareText className="w-5 h-5 text-white" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
