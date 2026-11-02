import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  MessageSquareText,
  Send,
  CheckCircle2,
  Instagram,
  Facebook,
  Compass,
  Navigation,
  ExternalLink,
  Copy,
  Check,
} from 'lucide-react';
import { siteConfig } from '../data/mockData.js';
import { SectionHeading } from '../components/SectionHeading.js';
import { SEO } from '../components/SEO.js';
import { saveInquiry } from '../services/adminStore.js';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [addressCopied, setAddressCopied] = useState(false);

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(siteConfig.address);
    setAddressCopied(true);
    setTimeout(() => setAddressCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveInquiry({
      name: formData.name.trim() || 'Guest',
      phone: formData.phone.trim() || 'On File',
      email: formData.email.trim() || '',
      subject: formData.subject,
      message: formData.message.trim(),
    });
    setSubmitted(true);
  };

  return (
    <div className="bg-[#02131A] text-[#F5F1E6] min-h-screen pt-12 pb-24">
      <SEO
        title="Contact & Hotel Location"
        description="Contact Emahlen Suites, Awka, Anambra State. Phone numbers, email, WhatsApp, directions near Kwata Junction flyover and Solution Fun City."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Contact & Location Guide"
          description="We are delighted to assist with suite bookings, private event hosting, airport transit coordination, and bespoke inquiries."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Contact Info & Direction Landmarks (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Contact Card */}
            <div className="bg-[#04202B] border border-[#50411E] rounded-2xl p-6 sm:p-7 shadow-xl">
              <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#F5F1E6] mb-6">
                Direct Hotel Lines
              </h3>

              <div className="space-y-5 text-sm text-[#F5F1E6]/85">
                {/* Physical Address */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#02131A] border border-[#50411E] flex items-center justify-center shrink-0 text-[#D4AF37]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-[#D4AF37] font-semibold block mb-0.5">
                      Hotel Address
                    </span>
                    <p className="leading-relaxed text-sm">
                      {siteConfig.address}
                    </p>
                  </div>
                </div>

                {/* Telephone numbers */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#02131A] border border-[#50411E] flex items-center justify-center shrink-0 text-[#D4AF37]">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-[#D4AF37] font-semibold block mb-0.5">
                      Front Desk & Reservations (24/7)
                    </span>
                    <div className="flex flex-col space-y-1">
                      {siteConfig.phones.map((phone) => (
                        <a
                          key={phone}
                          href={`tel:${phone.replace(/\s+/g, '')}`}
                          className="hover:text-[#D4AF37] transition-colors"
                        >
                          {phone}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#02131A] border border-[#50411E] flex items-center justify-center shrink-0 text-[#D4AF37]">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-[#D4AF37] font-semibold block mb-0.5">
                      Official Email
                    </span>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="hover:text-[#D4AF37] transition-colors"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#02131A] border border-[#50411E] flex items-center justify-center shrink-0 text-[#25D366]">
                    <MessageSquareText className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-[#25D366] font-semibold block mb-0.5">
                      Instant WhatsApp Concierge
                    </span>
                    <a
                      href={`https://wa.me/${siteConfig.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#25D366] transition-colors"
                    >
                      Chat with Reservation Team
                    </a>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="mt-8 pt-6 border-t border-[#50411E]/70 flex items-center gap-3">
                <span className="text-xs text-[#F5F1E6]/70 uppercase tracking-wider mr-2">
                  Follow Us:
                </span>
                <a
                  href={siteConfig.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-lg bg-[#02131A] border border-[#50411E] hover:border-[#D4AF37] hover:text-[#D4AF37] flex items-center justify-center transition-colors text-[#F5F1E6]"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={siteConfig.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-lg bg-[#02131A] border border-[#50411E] hover:border-[#D4AF37] hover:text-[#D4AF37] flex items-center justify-center transition-colors text-[#F5F1E6]"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Landmark Directions Box */}
            <div className="bg-[#04202B] border border-[#50411E] rounded-2xl p-6">
              <div className="flex items-center gap-2 text-[#D4AF37] font-serif text-lg font-medium mb-3">
                <Compass className="w-5 h-5 text-[#D4AF37]" />
                <span>Navigating to Emahlen Suite</span>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm text-[#F5F1E6]/80 leading-relaxed font-light">
                <li>
                  <strong className="text-[#F5F1E6]">From Onitsha / Asaba:</strong> Follow the expressway towards Awka. As you approach the Kwata Junction flyover, keep right just before Solution Fun City.
                </li>
                <li>
                  <strong className="text-[#F5F1E6]">From Enugu:</strong> Drive through Amansea into Awka central expressway. Cross the Kwata flyover, loop around Kwata Junction, and we are right along the service corridor.
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column: Contact Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-[#04202B] border border-[#50411E] rounded-2xl p-6 sm:p-8 shadow-xl">
              <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">
                Direct Inquiries
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#F5F1E6] mt-1 mb-2">
                Send Us a Message
              </h3>
              <p className="text-sm text-[#F5F1E6]/70 mb-6 font-light">
                Fill in your details below and our front desk concierge will respond promptly.
              </p>

              {submitted ? (
                <div className="text-center py-10 bg-[#02131A] border border-[#50411E] rounded-xl p-6">
                  <div className="w-14 h-14 bg-[#07202B] border border-[#D4AF37] text-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="font-serif text-xl font-medium text-[#F5F1E6] mb-2">
                    Message Dispatched Successfully
                  </h4>
                  <p className="text-sm text-[#F5F1E6]/80 max-w-md mx-auto mb-6 font-light">
                    Thank you, {formData.name}. Our front desk management team has received your message and will reach out to you within an hour.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        subject: 'General Inquiry',
                        message: '',
                      });
                    }}
                    className="border border-[#50411E] hover:border-[#D4AF37] text-[#D4AF37] text-xs font-semibold uppercase tracking-wider px-5 py-2.5 rounded-lg transition-colors"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#D4AF37] font-medium mb-1.5">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="e.g. Barrister Ngozi Okeke"
                        className="w-full bg-[#02131A] border border-[#50411E] rounded-lg px-3.5 py-2.5 text-sm text-[#F5F1E6] focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#D4AF37] font-medium mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        placeholder="e.g. +234 814 000 0000"
                        className="w-full bg-[#02131A] border border-[#50411E] rounded-lg px-3.5 py-2.5 text-sm text-[#F5F1E6] focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#D4AF37] font-medium mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="e.g. guest@example.com"
                        className="w-full bg-[#02131A] border border-[#50411E] rounded-lg px-3.5 py-2.5 text-sm text-[#F5F1E6] focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#D4AF37] font-medium mb-1.5">
                        Inquiry Subject
                      </label>
                      <select
                        value={formData.subject}
                        onChange={(e) =>
                          setFormData({ ...formData, subject: e.target.value })
                        }
                        className="w-full bg-[#02131A] border border-[#50411E] rounded-lg px-3.5 py-2.5 text-sm text-[#F5F1E6] focus:border-[#D4AF37] focus:outline-none"
                      >
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Room Reservation">Room & Suite Reservation</option>
                        <option value="Dining / Banquet">Restaurant & Banquet Hosting</option>
                        <option value="Poolside / Event">Poolside Event & Private Cabana</option>
                        <option value="Corporate / Group">Corporate Delegation Stay</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#D4AF37] font-medium mb-1.5">
                      Your Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Please write your request, desired dates, or questions here..."
                      className="w-full bg-[#02131A] border border-[#50411E] rounded-lg px-3.5 py-3 text-sm text-[#F5F1E6] focus:border-[#D4AF37] focus:outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-gold-shine w-full sm:w-auto bg-[#D4AF37] hover:bg-[#C59B27] active:bg-[#AA821C] text-[#02131A] font-semibold text-sm py-3 px-8 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-lg shadow-[#D4AF37]/20 cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-[#02131A]" />
                    <span>Send Inquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Google Map & Physical Navigation Section */}
        <div className="mt-14 pt-10 border-t border-[#50411E]/70">
          <div className="bg-[#04202B] border border-[#50411E] rounded-2xl p-6 sm:p-8 shadow-2xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
                  <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">
                    Google Maps & GPS Navigation
                  </span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#F5F1E6]">
                  Locate Emahlen Suites in Awka
                </h3>
                <p className="text-xs sm:text-sm text-[#F5F1E6]/75 mt-1 max-w-3xl font-light leading-relaxed">
                  {siteConfig.address}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="min-h-11 inline-flex items-center gap-1.5 bg-[#02131A] hover:bg-[#07202B] border border-[#50411E] hover:border-[#D4AF37] text-xs font-medium text-[#F5F1E6] hover:text-[#D4AF37] px-3.5 py-2.5 rounded-lg transition-colors cursor-pointer"
                >
                  {addressCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#25D366]" />
                      <span className="text-[#25D366]">Address Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>

                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=Kwata+Junction,+Enugu-Onitsha+Expressway,+Awka,+Anambra+State,+Nigeria"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold-shine min-h-11 inline-flex items-center gap-1.5 bg-[#D4AF37] hover:bg-[#C59B27] active:bg-[#AA821C] text-[#02131A] text-xs font-semibold px-4 py-2.5 rounded-lg transition-all shadow-md shadow-[#D4AF37]/20"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Get Driving Directions</span>
                  <ExternalLink className="w-3 h-3 ml-0.5" />
                </a>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="relative w-full h-[400px] sm:h-[480px] rounded-xl overflow-hidden border border-[#50411E]/80 shadow-inner bg-[#02131A]">
              <iframe
                title="Google Map - Emahlen Suites Location Awka"
                src="https://maps.google.com/maps?q=Kwata+Junction,+Enugu+-+Onitsha+Expressway,+Awka,+Anambra+State,+Nigeria&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full filter contrast-[1.05] brightness-[0.95]"
              />

              {/* Floating Address Chip */}
              <div className="absolute top-4 left-4 max-w-sm hidden sm:block bg-[#02131A]/95 backdrop-blur-md border border-[#50411E] rounded-xl p-3.5 shadow-2xl text-xs">
                <div className="flex items-center gap-2 text-[#D4AF37] font-semibold mb-1">
                  <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Emahlen Suites Awka</span>
                </div>
                <p className="text-[#F5F1E6]/85 text-[11px] leading-relaxed">
                  Off Kwata Junction, before Solution Fun City, along the Enugu-Onitsha Expressway (near the Kwata Junction flyover), Awka, Anambra State, Nigeria
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
