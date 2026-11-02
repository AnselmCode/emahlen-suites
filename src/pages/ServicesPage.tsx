import React from 'react';
import { services, siteConfig } from '../data/mockData.js';
import { ServiceCard } from '../components/ServiceCard.js';
import { SectionHeading } from '../components/SectionHeading.js';
import { SEO } from '../components/SEO.js';
import { MessageSquareText, Sparkles, CheckCircle2 } from 'lucide-react';

export const ServicesPage: React.FC = () => {
  return (
    <div className="bg-[#02131A] text-[#F5F1E6] min-h-screen pt-12 pb-24">
      <SEO
        title="Hotel Services & Luxury Amenities"
        description="Explore the premier amenities at Emahlen Suites, Awka: Fine dining restaurant, VIP bar, outdoor swimming pool, gym, wellness spa, salon, and express laundry."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Hospitality & Indulgence"
          title="Amenities & Concierge Services"
          description="From authentic Igbo gourmet gastronomy to invigorating fitness, rejuvenating wellness rituals, and seamless 24/7 hospitality."
        />

        {/* 8 Services Grid (Hours removed per requirement 4) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        {/* Highlight Focus: Dining & VIP Lounge (#04202B with Art Deco texture) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Dining feature card */}
          <div className="bg-[#04202B] border border-[#50411E] rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#D4AF37] font-semibold mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Culinary Excellence</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#F5F1E6] mb-3">
                The Emahlen Restaurant
              </h3>
              <p className="text-sm text-[#F5F1E6]/80 leading-relaxed font-light mb-6">
                Savor traditional Anambra specialties like Ofe Oha, Bitterleaf soup with pounded yam, Nkwobi, fresh Catfish peppersoup, alongside Continental classics and hearty breakfast banquets.
              </p>

              <div className="space-y-2.5 text-xs sm:text-sm text-[#F5F1E6]/85 mb-6">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                  <span>Complimentary breakfast for executive and suite guests</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                  <span>24-Hour in-room dining and room service</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                  <span>Private dining banquets and executive reservations</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#50411E]/70 flex items-center justify-between">
              <span className="text-xs text-[#D4AF37] font-medium">
                Fine Dining & Eastern Delicacies
              </span>
              <a
                href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
                  'Hello Emahlen Suites Restaurant, I would like to make a table reservation or request the dining menu.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 text-xs text-[#D4AF37] hover:underline flex items-center gap-1 font-semibold"
              >
                <span>Reserve a Table</span>
                <MessageSquareText className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Bar & Cabana Pool feature card */}
          <div className="bg-[#04202B] border border-[#50411E] rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#D4AF37] font-semibold mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Leisure & Nightlife</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#F5F1E6] mb-3">
                Lounge Bar & Poolside Cabanas
              </h3>
              <p className="text-sm text-[#F5F1E6]/80 leading-relaxed font-light mb-6">
                Unwind by the tranquil waters of our outdoor swimming pool or indulge in top-shelf single malts, cognac, chilled champagne, and handcrafted cocktails in the sophisticated ambience of our lounge.
              </p>

              <div className="space-y-2.5 text-xs sm:text-sm text-[#F5F1E6]/85 mb-6">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                  <span>Poolside drink service and private sun loungers</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                  <span>Premium whiskey, scotch, and imported wines selection</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                  <span>Atmospheric evening lighting and ambient music</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#50411E]/70 flex items-center justify-between">
              <span className="text-xs text-[#D4AF37] font-medium">
                Poolside Lounge & VIP Bar
              </span>
              <a
                href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
                  'Hello Emahlen Suites, I would like to inquire about hosting a private gathering or booking poolside cabanas.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 text-xs text-[#D4AF37] hover:underline flex items-center gap-1 font-semibold"
              >
                <span>Cabana Inquiry</span>
                <MessageSquareText className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
