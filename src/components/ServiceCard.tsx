import React from 'react';
import {
  UtensilsCrossed,
  Wine,
  Waves,
  Dumbbell,
  Sparkles,
  Scissors,
  Shirt,
  Wifi,
  LucideIcon,
} from 'lucide-react';
import { SafeImage } from './SafeImage.js';

const iconMap: Record<string, LucideIcon> = {
  UtensilsCrossed,
  Wine,
  Waves,
  Dumbbell,
  Sparkles,
  Scissors,
  Shirt,
  Wifi,
};

export interface ServiceData {
  id: string;
  title: string;
  iconName: string;
  image?: string;
  description: string;
}

interface ServiceCardProps {
  service: ServiceData;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  const IconComponent = iconMap[service.iconName] || Sparkles;

  return (
    <div className="group relative bg-[#04202B]/95 hover:bg-[#04202B] rounded-2xl border border-[#50411E] hover:border-[#D4AF37]/80 hover:shadow-[0_12px_28px_-5px_rgba(212,175,55,0.18)] hover:-translate-y-1 transition-all duration-300 ease-out flex flex-col overflow-hidden shadow-xl">
      {/* Service Photography Header */}
      {service.image && (
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#02131A]">
          <SafeImage
            src={service.image}
            alt={`${service.title} at Emahlen Suites Awka`}
            loading="lazy"
            width="600"
            height="375"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          {/* Subtle cinematic gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#04202B] via-transparent to-[#02131A]/30 pointer-events-none" />
        </div>
      )}

      {/* Floating Gold Icon Badge */}
      <div className={`px-6 ${service.image ? '-mt-6' : 'pt-6'} relative z-10`}>
        <div className="w-12 h-12 rounded-xl bg-[#02131A] border-2 border-[#D4AF37] shadow-lg shadow-[#D4AF37]/20 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
          <IconComponent
            className="w-6 h-6 text-[#D4AF37] stroke-[1.75]"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Content */}
      <div className="p-6 pt-3 flex-1 flex flex-col justify-between">
        <div>
          {/* Title */}
          <h3 className="font-serif text-xl font-medium text-[#F5F1E6] group-hover:text-[#D4AF37] transition-colors mb-2">
            {service.title}
          </h3>

          {/* Description */}
          <p className="text-sm text-[#F5F1E6]/80 leading-relaxed font-light">
            {service.description}
          </p>
        </div>

        {/* Elegant Bottom Accent Line */}
        <div className="mt-5 pt-3 border-t border-[#50411E]/50 flex items-center justify-between text-xs text-[#D4AF37] font-medium opacity-80 group-hover:opacity-100 transition-opacity">
          <span>Emahlen Suites Hospitality</span>
          <span className="w-1.5 h-1.5 rotate-45 bg-[#D4AF37]" />
        </div>
      </div>
    </div>
  );
};
