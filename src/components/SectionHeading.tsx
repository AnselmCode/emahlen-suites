import React from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  subtitle?: string; // alias or additional detail
  title: string;
  description?: string;
  center?: boolean;
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  subtitle,
  title,
  description,
  center = true,
  className = '',
}) => {
  const topText = eyebrow || subtitle;

  return (
    <div
      className={`mb-12 sm:mb-16 ${
        center ? 'text-center max-w-3xl mx-auto' : 'max-w-2xl'
      } ${className}`}
    >
      {/* Small gold uppercase eyebrow text */}
      {topText && (
        <div
          className={`inline-flex items-center gap-2 mb-3 text-xs sm:text-sm font-medium tracking-[0.28em] uppercase text-[#D4AF37] ${
            center ? 'justify-center' : ''
          }`}
        >
          <span>{topText}</span>
        </div>
      )}

      {/* Large Serif Title */}
      <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight text-[#F5F1E6] leading-tight mb-3">
        {title}
      </h2>

      {/* Elegant gold divider ornament: thin line with a small diamond in the centre */}
      <div
        className={`flex items-center gap-3 my-4 ${
          center ? 'justify-center' : 'justify-start'
        }`}
        aria-hidden="true"
      >
        <span className="w-12 sm:w-16 h-px bg-gradient-to-r from-transparent to-[#D4AF37]/70" />
        <span className="w-1.5 h-1.5 rotate-45 bg-[#D4AF37] shadow-sm shadow-[#D4AF37]" />
        <span className="w-12 sm:w-16 h-px bg-gradient-to-l from-transparent to-[#D4AF37]/70" />
      </div>

      {/* Subtitle / Description */}
      {description && (
        <p className="text-[#F5F1E6]/80 text-sm sm:text-base leading-relaxed font-light mt-2">
          {description}
        </p>
      )}
    </div>
  );
};
